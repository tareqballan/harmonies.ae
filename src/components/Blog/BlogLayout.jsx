import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../Footer/Footer';
import Nav from '../Nav/Nav';
import BecomeSellerModal from '../BecomeSellerModal/BecomeSellerModal';
import { usePageMeta } from '../../hooks/usePageMeta';
import legal from '../LegalPage/LegalPage.module.css';

const LABELS = {
  en: { badge: 'Blog', switchTo: 'العربية', switchLang: 'ar' },
  ar: { badge: 'المدونة', switchTo: 'English', switchLang: 'en' },
};

/** Structured data for search engines and AI assistants. */
export function JsonLd({ data }) {
  // "<" escaped so the JSON can't close the <script> element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/**
 * Shared chrome for blog pages in English and Arabic: nav, centered content
 * column, language switch and footer. Uses the legal pages' typography.
 * `children` may be a function that receives `openSellerModal`.
 */
export default function BlogLayout({ title, description, path, altPath, lang = 'en', children }) {
  const t = LABELS[lang];
  usePageMeta({ title, description, path });

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    return () => { html.lang = 'en'; };
  }, [lang]);

  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);
  const openSellerModal = () => setIsSellerModalOpen(true);

  return (
    <div className={legal.page}>
      <Nav variant="light" onJoinNow={openSellerModal} />

      <div className={`${legal.wrap} ${lang === 'ar' ? legal.rtl : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
        <div className={legal.topRow}>
          <Link to={lang === 'ar' ? '/ar/blog' : '/blog'} className={legal.badge}>{t.badge}</Link>
          <Link to={altPath} className={legal.langSwitch} lang={t.switchLang} hrefLang={t.switchLang}>{t.switchTo}</Link>
        </div>
        {typeof children === 'function' ? children(openSellerModal) : children}
      </div>

      <Footer />
      <BecomeSellerModal isOpen={isSellerModalOpen} onClose={() => setIsSellerModalOpen(false)} />
    </div>
  );
}
