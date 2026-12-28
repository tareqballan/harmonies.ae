import { onRequestPost as applyHandler } from '../functions/api/apply.js';
import { onRequestPost as contactHandler } from '../functions/api/contact.js';
import { onRequestPost as consentHandler } from '../functions/api/consent.js';
import { onRequestPost as bannerImpressionHandler } from '../functions/api/banner-impression.js';
import { onRequestPost as deleteAccountHandler } from '../functions/api/delete-account.js';
import { SITE_URL, PAGE_META } from './pageMeta.js';
import { RETIRED_POLICY_PATHS } from './legalPolicies.js';
import { handlePlansApi } from './planService.js';
import { handlePolicyApi, servePolicyPage } from './policyService.js';

class ElementSetter {
  constructor(content) {
    this.content = content;
  }
  element(element) {
    element.setInnerContent(this.content);
  }
}

class AttributeSetter {
  constructor(attribute, value) {
    this.attribute = attribute;
    this.value = value;
  }
  element(element) {
    element.setAttribute(this.attribute, this.value);
  }
}

// Rewrites the static, homepage-only <title>/description/canonical/OG tags
// baked into index.html so the raw HTML for each route (before any client
// JS runs) already carries that route's own metadata. Without this, every
// route served the same canonical="/" tag, which made Google treat
// /features, /faqs, etc. as duplicates of the homepage and drop them from
// the index.
function injectPageMeta(response, pathname) {
  const meta = PAGE_META[pathname];
  if (!meta) return response;
  const canonicalUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`;

  return new HTMLRewriter()
    .on('title', new ElementSetter(meta.title))
    .on('link[rel="canonical"]', new AttributeSetter('href', canonicalUrl))
    .on('meta[name="description"]', new AttributeSetter('content', meta.description))
    .on('meta[property="og:title"]', new AttributeSetter('content', meta.title))
    .on('meta[property="og:description"]', new AttributeSetter('content', meta.description))
    .on('meta[property="og:url"]', new AttributeSetter('content', canonicalUrl))
    .on('meta[name="twitter:title"]', new AttributeSetter('content', meta.title))
    .on('meta[name="twitter:description"]', new AttributeSetter('content', meta.description))
    .transform(response);
}

// Legal pages retired when the policies were consolidated (November and
// December 2026). Their content now lives in another page or a section of
// one, so each old URL permanently redirects there.
const LEGACY_REDIRECTS = {
  ...RETIRED_POLICY_PATHS,
  '/cookies-policy': '/privacy-policy#cookies',
  '/seller-verification-kyc-policy': '/seller-agreement#verification',
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    const legacyPath = url.pathname.replace(/(\.html|\/)$/, '');
    const redirectTo = LEGACY_REDIRECTS[legacyPath];
    if (redirectTo) {
      const target = new URL(redirectTo, url);
      target.search = url.search;
      return Response.redirect(target.toString(), 301);
    }

    if (url.pathname === '/api/apply' && request.method === 'POST') {
      return applyHandler({ request, env });
    }

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      return contactHandler({ request, env, ctx });
    }

    if (url.pathname === '/api/consent' && request.method === 'POST') {
      return consentHandler({ request, env });
    }

    if (url.pathname === '/api/banner-impression' && request.method === 'POST') {
      return bannerImpressionHandler({ request, env });
    }

    if (url.pathname === '/api/delete-account' && request.method === 'POST') {
      return deleteAccountHandler({ request, env, ctx });
    }

    if (url.pathname.startsWith('/api/policies/') && request.method === 'GET') {
      return handlePolicyApi(url, env, ctx);
    }

    if (url.pathname === '/api/plans' && request.method === 'GET') {
      return handlePlansApi(env, ctx);
    }

    // Legal pages: the prerendered file with the published policy text from
    // the database (see policyService.js and run_worker_first in wrangler.toml).
    const policyPage = await servePolicyPage(request, env, ctx);
    if (policyPage) return policyPage;

    // Try to serve a static asset; fall back to index.html for SPA routes
    const assetResponse = await env.ASSETS.fetch(request).catch(() => null);
    if (assetResponse && assetResponse.status !== 404) return assetResponse;

    // SPA fallback: serve index.html for all unmatched paths
    const indexRequest = new Request(new URL('/', url).toString(), request);
    const indexResponse = await env.ASSETS.fetch(indexRequest);
    return injectPageMeta(indexResponse, url.pathname);
  },
};
