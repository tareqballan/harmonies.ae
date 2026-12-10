import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../Footer/Footer';
import Nav from '../Nav/Nav';
import BecomeSellerModal from '../BecomeSellerModal/BecomeSellerModal';
import { usePageMeta } from '../../hooks/usePageMeta';
import styles from './LegalPage.module.css';
import { formatLegalDate } from '../../legalPolicies';

/**
 * Date of the built-in revision of the legal documents, shown as "Last
 * Updated: <date>" when no version is published in the database. Bump both
 * values when the built-in text changes.
 */
export const LEGAL_LAST_UPDATED = '21 November 2026';
export const LEGAL_LAST_UPDATED_AR = '21 نوفمبر 2026';

// Every legal document exists in English at /<slug> and in Arabic at
// /ar/<slug>, with the same section anchors in both.
export const AR_PREFIX = '/ar';
export const toArabicPath = (path) => `${AR_PREFIX}${path}`;
export const toEnglishPath = (path) => path.replace(/^\/ar(?=\/)/, '');

const LABELS = {
  en: {
    badge: 'Legal',
    updated: 'Last Updated',
    switchTo: 'العربية',
    switchLang: 'ar',
    brand: 'Harmonies',
    prevails: 'This document is available in English and Arabic. If there is any inconsistency between the two versions, the Arabic version prevails.',
  },
  ar: {
    badge: 'قانوني',
    updated: 'آخر تحديث',
    switchTo: 'English',
    switchLang: 'en',
    brand: 'هارمونيز',
    prevails: 'تتوفر هذه الوثيقة باللغتين العربية والإنجليزية، وفي حال وجود أي تعارض بين النسختين، تسود النسخة العربية.',
  },
};

/**
 * The identical Contact block that closes every legal document. Pass the
 * document-specific lead-in sentence as `intro`.
 */
export function LegalContact({ intro, lang = 'en' }) {
  if (lang === 'ar') {
    return (
      <>
        <p className={styles.p}>{intro}</p>
        <p className={styles.p}>
          <strong>هارمونيز (Harmonies)</strong><br />
          تُشغّلها شركة Lumiere Global Ventures LLC-FZ<br />
          البريد الإلكتروني: <a href="mailto:info@lgv.ae" className={styles.link} dir="ltr">info@lgv.ae</a><br />
          العنوان: الطابق السادس، المنطقة الحرة بميدان، ند الشبا، دبي، الإمارات العربية المتحدة
        </p>
      </>
    );
  }
  return (
    <>
      <p className={styles.p}>{intro}</p>
      <p className={styles.p}>
        <strong>Harmonies</strong><br />
        Operated by Lumiere Global Ventures LLC-FZ<br />
        Email: <a href="mailto:info@lgv.ae" className={styles.link}>info@lgv.ae</a><br />
        Address: 6th Floor, Meydan Freezone, Nad Al-Sheba, Dubai, United Arab Emirates
      </p>
    </>
  );
}

/* Small building blocks used by the Arabic documents to keep their markup
   short. They render exactly the same elements and classes as the English
   documents. */
export const P = ({ children }) => <p className={styles.p}>{children}</p>;
export const H2 = ({ id, children }) => <h2 id={id} className={styles.h2}>{children}</h2>;
export const H3 = ({ children }) => <h3 className={styles.h3}>{children}</h3>;
export const UL = ({ items }) => (
  <ul className={styles.ul}>{items.map((item, i) => <li key={i} className={styles.li}>{item}</li>)}</ul>
);
export const OL = ({ items }) => (
  <ol className={styles.ul}>{items.map((item, i) => <li key={i} className={styles.li}>{item}</li>)}</ol>
);
export const L = ({ to, children }) => {
  if (/^(https?:|mailto:)/.test(to)) {
    const external = to.startsWith('http') && !to.startsWith('https://harmonies.ae');
    return (
      <a href={to} className={styles.link} dir="ltr" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  if (to.startsWith('#')) return <a href={to} className={styles.link}>{children}</a>;
  return <Link to={to} className={styles.link}>{children}</Link>;
};

/**
 * The version of this document published in the database, or null to show
 * the built-in text. On a full page load the worker has already put it in
 * the page (<script id="policy-data">); on in-app navigation it is fetched.
 */
function usePublishedPolicy(slug, lang) {
  const [policy, setPolicy] = useState(() => {
    if (typeof document === 'undefined') return null;
    try {
      const data = JSON.parse(document.getElementById('policy-data')?.textContent || 'null');
      return data && data.slug === slug && data.lang === lang ? data : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (policy && policy.slug === slug && policy.lang === lang) return undefined;
    setPolicy(null);
    let cancelled = false;
    fetch(`/api/policies/${lang}/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => { if (!cancelled && data) setPolicy(data); })
      .catch(() => {});
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, lang]);

  return policy && policy.slug === slug && policy.lang === lang ? policy : null;
}

/**
 * Shared chrome for the legal documents (Terms and Conditions, Privacy
 * Policy, Return and Refund Policy, Delivery Policy, Seller Agreement) in
 * English and Arabic: nav, centered content column, and the site-wide
 * footer. The nav and footer stay in English; for Arabic only the document
 * column is right-to-left.
 */
export default function LegalPage({ title, description, path, lang = 'en', children }) {
  const t = LABELS[lang];
  const altPath = lang === 'ar' ? toEnglishPath(path) : toArabicPath(path);
  const slug = toEnglishPath(path).slice(1);
  const published = usePublishedPolicy(slug, lang);
  const shownTitle = published ? published.title : title;
  const date = published
    ? formatLegalDate(published.effectiveDate, lang)
    : (lang === 'ar' ? LEGAL_LAST_UPDATED_AR : LEGAL_LAST_UPDATED);
  usePageMeta({ title: `${shownTitle} | ${t.brand}`, description, path });

  // Links inside database HTML are plain <a> tags; open internal ones in-app.
  const navigate = useNavigate();
  const handleBodyClick = (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (!a || a.target || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(a.getAttribute('href'));
  };

  // Tell the browser (screen readers, hyphenation, fonts) the page language.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    return () => { html.lang = 'en'; };
  }, [lang]);

  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);
  const handleJoinNow = () => setIsSellerModalOpen(true);
  const closeSellerModal = () => setIsSellerModalOpen(false);

  return (
    <div className={styles.page}>
      <Nav variant="light" onJoinNow={handleJoinNow} />

      <div className={`${styles.wrap} ${lang === 'ar' ? styles.rtl : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
        <div className={styles.topRow}>
          <div className={styles.badge}>{t.badge}</div>
          <Link to={altPath} className={styles.langSwitch} lang={t.switchLang} hrefLang={t.switchLang}>{t.switchTo}</Link>
        </div>
        <h1 className={styles.title} data-policy-title="">{shownTitle}</h1>
        <p className={styles.meta}>
          <strong>{t.updated}:</strong> <span data-policy-date="">{date}</span>
        </p>
        <p className={`${styles.meta} ${styles.metaLast}`}>{t.prevails}</p>
        <div className={styles.divider} />
        {published ? (
          <div className={styles.body} data-policy-body="" onClick={handleBodyClick} dangerouslySetInnerHTML={{ __html: published.html }} />
        ) : (
          <div className={styles.body} data-policy-body="">{children}</div>
        )}
      </div>

      <Footer />
      <BecomeSellerModal isOpen={isSellerModalOpen} onClose={closeSellerModal} />
    </div>
  );
}
