// Blog articles. Every article exists in English at /blog/<slug> and in
// Arabic at /ar/blog/<slug>. Add new articles at the top of the list, and
// add their routes to AppRoutes.jsx and their URLs to public/sitemap.xml.
export const BLOG_POSTS = [
  {
    slug: 'licence-to-sell-on-instagram-uae',
    published: '2026-12-17',
    updated: '2026-12-17',
    en: {
      title: 'Do You Need a Licence to Sell on Instagram or TikTok in the UAE?',
      seoTitle: 'Licence to Sell on Instagram & TikTok in the UAE | Harmonies',
      description: 'Yes, selling on social media in the UAE needs a licence. Compare the eTrader, Eitimad, Tajer and free-zone options, and when you need an advertiser permit.',
      date: '17 December 2026',
    },
    ar: {
      title: 'هل تحتاج إلى رخصة للبيع على انستقرام أو تيك توك في الإمارات؟',
      seoTitle: 'رخصة البيع على انستقرام وتيك توك في الإمارات | هارمونيز',
      description: 'نعم، البيع عبر وسائل التواصل الاجتماعي في الإمارات يحتاج إلى رخصة. تعرّف على رخص التاجر الإلكتروني واعتماد وتاجر والمناطق الحرة، ومتى تحتاج إلى تصريح المعلن.',
      date: '17 ديسمبر 2026',
    },
  },
];

export const BLOG_PATH = '/blog';
export const blogPath = (slug, lang = 'en') => `${lang === 'ar' ? '/ar' : ''}${BLOG_PATH}/${slug}`;

// Every English blog URL (index + articles); the Arabic ones are the same
// paths under /ar. Used by the prerender for routes and hreflang links.
export const BLOG_ROUTES = [BLOG_PATH, ...BLOG_POSTS.map((p) => blogPath(p.slug))];
