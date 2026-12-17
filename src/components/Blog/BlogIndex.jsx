import { Link } from 'react-router-dom';
import BlogLayout from './BlogLayout';
import legal from '../LegalPage/LegalPage.module.css';
import styles from './Blog.module.css';
import { PAGE_META } from '../../pageMeta';
import { BLOG_POSTS, blogPath } from '../../blog/posts';

const COPY = {
  en: {
    h1: 'Harmonies Blog',
    intro: 'Practical guides for UAE sellers who sell on Instagram, TikTok and WhatsApp: licences, delivery, payments and growing your shop.',
  },
  ar: {
    h1: 'مدونة هارمونيز',
    intro: 'أدلة عملية للبائعين في الإمارات الذين يبيعون عبر انستقرام وتيك توك وواتساب: الرخص، والتوصيل، والدفع، وتنمية متجرك.',
  },
};

export default function BlogIndex({ lang = 'en' }) {
  const path = lang === 'ar' ? '/ar/blog' : '/blog';
  const meta = PAGE_META[path];
  const c = COPY[lang];
  return (
    <BlogLayout title={meta.title} description={meta.description} path={path} altPath={lang === 'ar' ? '/blog' : '/ar/blog'} lang={lang}>
      <h1 className={legal.title}>{c.h1}</h1>
      <p className={`${legal.meta} ${legal.metaLast}`}>{c.intro}</p>
      <ul className={styles.list}>
        {BLOG_POSTS.map((post) => {
          const p = post[lang];
          return (
            <li key={post.slug}>
              <Link to={blogPath(post.slug, lang)} className={styles.card}>
                <h2 className={styles.cardTitle}>{p.title}</h2>
                <p className={styles.cardText}>{p.description}</p>
                <span className={styles.cardDate}>{p.date}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </BlogLayout>
  );
}
