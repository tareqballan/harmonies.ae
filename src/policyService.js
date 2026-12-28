// Worker-only. Loads the published legal documents from the Harmonies API
// (the policies managed in the dashboard), so a newly published version
// appears on the website within minutes, without a redeploy.
//
// Configuration: POLICY_API_URL in wrangler.toml [vars], e.g.
// https://api.harmonies.ae/api/v1. Empty = feature off; the site shows the
// text built into it. The endpoint is public, so no key is needed.
//
// API: GET {POLICY_API_URL}/policies/{POLICY_TYPE}/current?audience={AUDIENCE}
//   200 { succeeded: true, data: { status: "PUBLISHED", title, titleAr,
//         content, contentAr, contentFormat: "HTML", versionNumber,
//         effectiveFrom, ... } }
//   404 when no version is published for that type and audience.
//
// Whatever goes wrong (backend down, bad data), pages fall back to the last
// good copy and then to the text built into the site, so a legal page is
// never empty.
import { formatLegalDate, parsePolicyPath, POLICY_LANGS, POLICY_SLUGS } from './legalPolicies.js';

const FRESH_SECONDS = 300;              // re-check the backend every 5 minutes
const STALE_SECONDS = 30 * 24 * 3600;   // keep the last good copy for 30 days
const UPSTREAM_TIMEOUT_MS = 4000;
const CACHE_ORIGIN = 'https://policy-cache.internal';

// ---- HTML sanitising -------------------------------------------------------
// The HTML comes from the database and is put straight into the page, so
// only plain document markup survives: no scripts, styles, event handlers,
// embeds or javascript: links.
const ALLOWED_TAGS = new Set([
  'p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'a', 'strong', 'b', 'em', 'i', 'u',
  'br', 'span', 'div', 'blockquote', 'hr', 'sup', 'sub',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
]);
const DROP_WITH_CONTENT = new Set([
  'script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'form',
  'input', 'button', 'select', 'textarea', 'link', 'meta', 'base', 'svg',
  'math', 'template', 'noscript', 'head', 'title',
]);
const ALLOWED_ATTRS = new Set(['id', 'href', 'dir', 'lang', 'colspan', 'rowspan']);
const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const EXTERNAL_HREF = /^https?:\/\/(?!(www\.)?harmonies\.ae(\/|$))/i;

class Sanitizer {
  element(el) {
    const tag = el.tagName.toLowerCase();
    if (DROP_WITH_CONTENT.has(tag)) { el.remove(); return; }
    if (!ALLOWED_TAGS.has(tag)) { el.removeAndKeepContent(); return; }
    const names = [...el.attributes].map(([name]) => name);
    for (const name of names) {
      if (!ALLOWED_ATTRS.has(name.toLowerCase())) el.removeAttribute(name);
    }
    if (tag === 'a') {
      const href = (el.getAttribute('href') || '').trim();
      if (!SAFE_HREF.test(href)) { el.removeAttribute('href'); return; }
      if (EXTERNAL_HREF.test(href)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    }
  }
}

async function sanitizeHtml(html) {
  return new HTMLRewriter()
    .on('*', new Sanitizer())
    .onDocument({ comments: (c) => c.remove() })
    .transform(new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
    .text();
}

// ---- Loading and caching ---------------------------------------------------

// Website page -> policy type and audience in the dashboard. All but the
// Seller Agreement are shared by buyers and sellers.
const API_POLICIES = {
  'terms-and-conditions': { type: 'TERMS_AND_CONDITIONS', audience: 'SELLER' },
  'privacy-policy': { type: 'PRIVACY_POLICY', audience: 'SELLER' },
  'delivery-return-refund-policy': { type: 'DELIVERY_RETURN_REFUND_POLICY', audience: 'SELLER' },
  'seller-agreement': { type: 'SELLER_AGREEMENT', audience: 'SELLER' },
};

async function fetchFromBackend(env, slug, lang) {
  const { type, audience } = API_POLICIES[slug];
  const base = env.POLICY_API_URL.replace(/\/+$/, '');
  const res = await fetch(`${base}/policies/${type}/current?audience=${audience}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`policy API returned ${res.status} for ${type}`);
  const body = await res.json();
  const data = body && body.succeeded ? body.data : null;

  const title = lang === 'ar' ? data?.titleAr : data?.title;
  const html = lang === 'ar' ? data?.contentAr : data?.content;
  const effective = data?.effectiveFrom || data?.publishedAt;
  const valid =
    data && data.status === 'PUBLISHED' && (!data.contentFormat || data.contentFormat === 'HTML') &&
    typeof title === 'string' && title.trim() && title.length <= 200 &&
    typeof effective === 'string' && /^\d{4}-\d{2}-\d{2}/.test(effective) &&
    typeof html === 'string' && html.length >= 100;
  // Missing Arabic (or English) text: show the built-in text for that language.
  if (!valid) throw new Error(`policy API sent no usable ${lang} ${type}`);

  return {
    slug,
    lang,
    title: title.trim(),
    version: data.versionNumber ?? null,
    effectiveDate: effective.slice(0, 10),
    html: await sanitizeHtml(html),
  };
}

const cacheKey = (kind, slug, lang) => new Request(`${CACHE_ORIGIN}/${kind}/${lang}/${slug}`);

function cacheEntry(policy, seconds) {
  return new Response(JSON.stringify(policy), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${seconds}` },
  });
}

/**
 * The published policy, sanitised, or null if the feature is off or no copy
 * is available (callers then show the built-in text).
 */
export async function getPolicy(env, ctx, slug, lang) {
  if (!env.POLICY_API_URL || !POLICY_SLUGS.includes(slug) || !POLICY_LANGS.includes(lang)) return null;
  const cache = caches.default;

  const fresh = await cache.match(cacheKey('fresh', slug, lang));
  if (fresh) return fresh.json();

  try {
    const policy = await fetchFromBackend(env, slug, lang);
    if (policy) {
      ctx.waitUntil(Promise.all([
        cache.put(cacheKey('fresh', slug, lang), cacheEntry(policy, FRESH_SECONDS)),
        cache.put(cacheKey('stale', slug, lang), cacheEntry(policy, STALE_SECONDS)),
      ]));
    }
    // A 404 means nothing is published: fall through to the built-in text.
    return policy;
  } catch (err) {
    console.error('policy fetch failed:', err.message);
    const stale = await cache.match(cacheKey('stale', slug, lang));
    return stale ? stale.json() : null;
  }
}

// ---- Request handlers ------------------------------------------------------

const NO_STORE = { 'Cache-Control': 'no-store' };

/** GET /api/policies/{lang}/{slug}: used by the app on in-site navigation. */
export async function handlePolicyApi(url, env, ctx) {
  const m = /^\/api\/policies\/(en|ar)\/([a-z-]+)$/.exec(url.pathname);
  const policy = m ? await getPolicy(env, ctx, m[2], m[1]) : null;
  if (!policy) return new Response('Not found', { status: 404, headers: NO_STORE });
  return new Response(JSON.stringify(policy), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=60`,
    },
  });
}

class Setter {
  constructor(content, html = false) { this.content = content; this.html = html; }
  element(el) { el.setInnerContent(this.content, { html: this.html }); }
}

/**
 * For a prerendered legal page, swap the built-in document text for the
 * published one, so crawlers and first paint both see the database version.
 * Returns null when the request isn't a legal page.
 */
export async function servePolicyPage(request, env, ctx) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;
  const url = new URL(request.url);
  const target = parsePolicyPath(url.pathname);
  if (!target) return null;

  // Ask for the full file: the page body changes independently of the
  // asset, so the asset's ETag no longer describes what we send.
  const headers = new Headers(request.headers);
  headers.delete('If-None-Match');
  headers.delete('If-Modified-Since');
  const asset = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
  if (!asset.ok) return asset;

  const policy = await getPolicy(env, ctx, target.slug, target.lang);
  if (!policy) return asset;

  const brand = target.lang === 'ar' ? 'هارمونيز' : 'Harmonies';
  // "<" escaped so the JSON can't close the <script> element.
  const json = JSON.stringify(policy).replace(/</g, '\\u003c');

  const res = new HTMLRewriter()
    .on('title', new Setter(`${policy.title} | ${brand}`))
    .on('[data-policy-title]', new Setter(policy.title))
    .on('[data-policy-date]', new Setter(formatLegalDate(policy.effectiveDate, target.lang)))
    .on('[data-policy-body]', new Setter(policy.html, true))
    .on('head', {
      element(el) {
        el.append(`<script type="application/json" id="policy-data">${json}</script>`, { html: true });
      },
    })
    .transform(asset);

  const out = new Response(res.body, res);
  out.headers.delete('ETag');
  out.headers.delete('Last-Modified');
  out.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  return out;
}
