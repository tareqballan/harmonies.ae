// Worker-only. Loads the seller packages managed in the dashboard from the
// Harmonies API, so the pricing page follows them without a redeploy.
//
// API: GET {POLICY_API_URL}/subscription-plans (public; only packages that are
// active for sellers). Answers are re-checked every 5 minutes; when the API is
// down the last good copy is used, and the page has built-in packages for the
// case that there is none (src/data/builtinPlans.js).
const FRESH_SECONDS = 300;
const STALE_SECONDS = 30 * 24 * 3600;
const UPSTREAM_TIMEOUT_MS = 4000;
const cacheKey = (kind) => new Request(`https://plan-cache.internal/${kind}`);

const text = (v) => (typeof v === 'string' ? v.trim() : '');
const list = (v) => (Array.isArray(v) ? v.map(text).filter(Boolean) : []);
const amount = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);

/**
 * The packages a seller can choose now, with only what the page shows. The
 * Seller Agreement (section 12) promises that the page shows each package's
 * commission and fees, so a package without them is left out.
 */
export function readPlans(body) {
  const data = body?.succeeded && Array.isArray(body.data) ? body.data : [];
  const plans = data
    .filter((p) => p?.isSelectable && text(p.nameEn || p.name) && amount(p.commissionPercentage) !== null && amount(p.subscriptionFee) !== null)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .map((p) => ({
      id: String(p.id),
      name: text(p.nameEn || p.name),
      tagline: text(p.taglineEn || p.tagline),
      commission: p.commissionPercentage,
      fee: p.subscriptionFee,
      discountedFee: amount(p.discountedSubscriptionFee),
      features: list(p.featuresEn || p.features),
      includes: text(p.includesPlanName),
      whatWeAsk: text(p.whatWeAskEn || p.whatWeAsk),
      badges: list(p.customBadgesEn || p.customBadges),
      recommended: p.isRecommended === true,
      noCommitments: p.isNoCommitments === true,
    }));
  if (!plans.length) throw new Error('plan API sent no usable packages');
  return plans;
}

const cacheEntry = (plans, seconds) =>
  new Response(JSON.stringify(plans), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${seconds}` },
  });

async function getPlans(env, ctx) {
  if (!env.POLICY_API_URL) return null;
  const cache = caches.default;
  const fresh = await cache.match(cacheKey('fresh'));
  if (fresh) return fresh.json();
  try {
    const res = await fetch(`${env.POLICY_API_URL.replace(/\/+$/, '')}/subscription-plans?page=1&pageSize=100`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`plan API returned ${res.status}`);
    const plans = readPlans(await res.json());
    ctx.waitUntil(Promise.all([
      cache.put(cacheKey('fresh'), cacheEntry(plans, FRESH_SECONDS)),
      cache.put(cacheKey('stale'), cacheEntry(plans, STALE_SECONDS)),
    ]));
    return plans;
  } catch (err) {
    console.error('plan fetch failed:', err.message);
    const stale = await cache.match(cacheKey('stale'));
    return stale ? stale.json() : null;
  }
}

/** GET /api/plans: the packages for the pricing page. */
export async function handlePlansApi(env, ctx) {
  const plans = await getPlans(env, ctx);
  if (!plans) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(JSON.stringify(plans), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60' },
  });
}
