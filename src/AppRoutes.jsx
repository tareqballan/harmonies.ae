import { Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import ContactUs from './components/ContactUs/ContactUs';
import DeleteAccountRequest from './components/DeleteAccountRequest/DeleteAccountRequest';
import LegalDocument from './components/LegalPage/LegalDocument';
import WhyHarmonies from './components/WhyHarmonies/WhyHarmonies';
import Pricing from './components/Pricing/Pricing';
import Features from './components/Features/Features';
import FAQs from './components/FAQs/FAQs';
import AboutHarmonies from './components/AboutHarmonies/AboutHarmonies';
import BlogIndex from './components/Blog/BlogIndex';
import LicenceToSellEn from './components/Blog/posts/LicenceToSellEn';
import LicenceToSellAr from './components/Blog/posts/LicenceToSellAr';
import { POLICY_SLUGS, RETIRED_POLICY_PATHS } from './legalPolicies';

/**
 * The site's routes. Shared by the browser entry (main.jsx) and the
 * build-time prerender (entry-server.jsx), so both render the same pages.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/delete-account" element={<DeleteAccountRequest />} />
      {/* Legal documents, in English and under /ar in Arabic */}
      {POLICY_SLUGS.flatMap((slug) => [
        <Route key={slug} path={`/${slug}`} element={<LegalDocument key={slug} slug={slug} lang="en" />} />,
        <Route key={`ar-${slug}`} path={`/ar/${slug}`} element={<LegalDocument key={`ar-${slug}`} slug={slug} lang="ar" />} />,
      ])}
      {/* Retired pages. The worker 301s these (see LEGACY_REDIRECTS in
          worker.js); these routes only catch in-app navigation. */}
      {Object.entries(RETIRED_POLICY_PATHS).map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="/cookies-policy" element={<Navigate to="/privacy-policy#cookies" replace />} />
      <Route path="/seller-verification-kyc-policy" element={<Navigate to="/seller-agreement#verification" replace />} />
      <Route path="/why-harmonies" element={<WhyHarmonies />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/features" element={<Features />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/about-harmonies" element={<AboutHarmonies />} />
      {/* Blog (English and Arabic); articles are listed in src/blog/posts.js */}
      <Route path="/blog" element={<BlogIndex lang="en" />} />
      <Route path="/ar/blog" element={<BlogIndex lang="ar" />} />
      <Route path="/blog/licence-to-sell-on-instagram-uae" element={<LicenceToSellEn />} />
      <Route path="/ar/blog/licence-to-sell-on-instagram-uae" element={<LicenceToSellAr />} />
    </Routes>
  );
}
