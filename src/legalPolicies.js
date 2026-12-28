// Shared by the browser app, the worker and the build-time prerender.

// Every legal document exists in English at /<slug> and in Arabic at /ar/<slug>.
export const POLICY_SLUGS = [
  'terms-and-conditions',
  'privacy-policy',
  'delivery-return-refund-policy',
  'seller-agreement',
];
export const POLICY_LANGS = ['en', 'ar'];

// Pages renamed or merged when the documents were restructured (December
// 2026). Used by the worker (301) and by the in-app routes.
const RETIRED_SLUGS = {
  'terms-of-service': 'terms-and-conditions',
  'return-refund-policy': 'delivery-return-refund-policy',
  'delivery-policy': 'delivery-return-refund-policy',
};
export const RETIRED_POLICY_PATHS = Object.fromEntries(
  Object.entries(RETIRED_SLUGS).flatMap(([from, to]) => [
    [`/${from}`, `/${to}`],
    [`/ar/${from}`, `/ar/${to}`],
  ]),
);

/** '/ar/privacy-policy' -> { slug: 'privacy-policy', lang: 'ar' }, or null. */
export function parsePolicyPath(pathname) {
  const m = /^\/(?:(ar)\/)?([a-z-]+)$/.exec(pathname);
  if (!m || !POLICY_SLUGS.includes(m[2])) return null;
  return { slug: m[2], lang: m[1] || 'en' };
}

/** '2026-11-21' -> '21 November 2026' / '21 نوفمبر 2026'. */
export function formatLegalDate(isoDate, lang) {
  const [y, mo, d] = isoDate.split('-').map(Number);
  const locale = lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB';
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, mo - 1, d)));
}
