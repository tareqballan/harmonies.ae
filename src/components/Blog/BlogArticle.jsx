import BlogLayout, { JsonLd } from './BlogLayout';
import legal from '../LegalPage/LegalPage.module.css';
import styles from './Blog.module.css';
import { SITE_URL } from '../../pageMeta';
import { BLOG_POSTS, blogPath } from '../../blog/posts';

const LABELS = {
  en: { published: 'Published', faq: 'Frequently asked questions', publisher: 'Harmonies' },
  ar: { published: 'تاريخ النشر', faq: 'الأسئلة الشائعة', publisher: 'هارمونيز' },
};

/**
 * One blog article: page chrome, H1, date, the article body, the FAQ section
 * and the Article + FAQPage structured data. `faqs` ({ q, a } with plain-text
 * answers) feeds both the visible FAQ and the FAQPage JSON-LD, so they stay
 * identical. `after` (e.g. the sources) is shown below the FAQ.
 */
export default function BlogArticle({ slug, lang = 'en', faqs = [], after = null, children }) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const p = post[lang];
  const t = LABELS[lang];
  const path = blogPath(slug, lang);
  const url = `${SITE_URL}${path}`;

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.description,
    inLanguage: lang,
    datePublished: post.published,
    dateModified: post.updated,
    mainEntityOfPage: url,
    image: `${SITE_URL}/assets/og-image.png`,
    author: { '@type': 'Organization', name: 'Harmonies', url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'Harmonies',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon-512.png` },
    },
  };
  const faqPage = faqs.length > 0 && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <BlogLayout title={p.seoTitle} description={p.description} path={path} altPath={blogPath(slug, lang === 'ar' ? 'en' : 'ar')} lang={lang}>
      {(openSellerModal) => (
        <article>
          <JsonLd data={article} />
          {faqPage && <JsonLd data={faqPage} />}
          <h1 className={legal.title}>{p.title}</h1>
          <p className={`${legal.meta} ${legal.metaLast}`}>
            <strong>{t.published}:</strong> <time dateTime={post.published}>{p.date}</time> · {t.publisher}
          </p>
          {typeof children === 'function' ? children(openSellerModal) : children}
          {faqs.length > 0 && (
            <section>
              <h2 className={legal.h2} id="faq">{t.faq}</h2>
              {faqs.map(({ q, a }) => (
                <div key={q}>
                  <h3 className={styles.faqQ}>{q}</h3>
                  <p className={legal.p}>{a}</p>
                </div>
              ))}
            </section>
          )}
          {after}
        </article>
      )}
    </BlogLayout>
  );
}
