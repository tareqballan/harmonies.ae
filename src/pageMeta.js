import { BLOG_POSTS, blogPath } from './blog/posts.js';

export const SITE_URL = 'https://harmonies.ae';

// Blog articles take their title/description from src/blog/posts.js.
const BLOG_META = Object.fromEntries(
  BLOG_POSTS.flatMap((post) => ['en', 'ar'].map((lang) => [
    blogPath(post.slug, lang),
    { title: post[lang].seoTitle, description: post[lang].description },
  ])),
);

// Mirrors the per-route title/description passed to usePageMeta() in each
// page component. Keep in sync with those when adding/editing routes.
export const PAGE_META = {
  '/': {
    title: 'Harmonies — From Zero to Hero',
    description: 'Harmonies helps local, social-first sellers turn their following into a professional online business.',
  },
  '/contact': {
    title: 'Contact Us | Harmonies',
    description: 'Have a question about selling on Harmonies? Get in touch — we usually reply within a day.',
  },
  '/delete-account': {
    title: 'Request Seller Account Deletion | Harmonies',
    description: 'Request the deletion of your Harmonies seller account.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Harmonies',
    description: 'How Harmonies collects, uses, stores, and protects your personal information, including our use of cookies.',
  },
  '/terms-of-service': {
    title: 'Terms and Conditions | Harmonies',
    description: 'The terms governing your access to and use of the Harmonies platform.',
  },
  '/return-refund-policy': {
    title: 'Return and Refund Policy | Harmonies',
    description: 'When customers may request returns, how returns are processed, and how refunds are issued on Harmonies.',
  },
  '/delivery-policy': {
    title: 'Delivery Policy | Harmonies',
    description: 'How orders are shipped on Harmonies, delivery fees, and expected delivery timeframes.',
  },
  '/seller-agreement': {
    title: 'Seller Agreement | Harmonies',
    description: 'The terms governing the relationship between Harmonies and sellers using the platform.',
  },
  // Arabic legal documents (titles match LegalPage: "<title> | هارمونيز")
  '/ar/privacy-policy': {
    title: 'سياسة الخصوصية | هارمونيز',
    description: 'كيف تجمع هارمونيز معلوماتك الشخصية وتستخدمها وتخزّنها وتحميها، بما في ذلك استخدامنا لملفات تعريف الارتباط.',
  },
  '/ar/terms-of-service': {
    title: 'الشروط والأحكام | هارمونيز',
    description: 'الشروط التي تحكم دخولك إلى منصة هارمونيز واستخدامها.',
  },
  '/ar/return-refund-policy': {
    title: 'سياسة الإرجاع واسترداد المبالغ | هارمونيز',
    description: 'متى يمكن للعملاء طلب الإرجاع، ومن يتحمّل تكاليف التوصيل، وكيف تتم معالجة المبالغ المستردة على هارمونيز.',
  },
  '/ar/delivery-policy': {
    title: 'سياسة التوصيل | هارمونيز',
    description: 'كيف يتم شحن الطلبات على هارمونيز، ورسوم التوصيل، ومدد التوصيل المتوقعة.',
  },
  '/ar/seller-agreement': {
    title: 'اتفاقية البائع | هارمونيز',
    description: 'الشروط التي تحكم العلاقة بين هارمونيز والبائعين الذين يستخدمون المنصة.',
  },
  '/why-harmonies': {
    title: 'Why Harmonies? | Turn Your Passion Into a Growing Business',
    description: 'See how Harmonies helps local businesses sell more, build their brand, and manage growth — all from one platform.',
  },
  '/pricing': {
    title: 'Pricing | Become a Harmonies Partner Seller for Free',
    description: "Join Harmonies at no cost — no fees, no contracts. Optional paid services like marketing and design support are available when you're ready to grow.",
  },
  '/features': {
    title: 'Features | Everything You Need to Sell, Market & Grow',
    description: "Explore Harmonies' seller tools — storefronts, curated collections, marketing support, order management, and analytics, built for local businesses.",
  },
  '/faqs': {
    title: 'FAQs | Harmonies Seller Questions Answered',
    description: 'Answers to common questions about becoming a Harmonies seller — eligibility, required documents, approval time, and how the platform works.',
  },
  '/about-harmonies': {
    title: 'About Harmonies | Empowering Local Creators',
    description: 'Harmonies is a social commerce platform designed to help local businesses and creators sell, grow, and build meaningful connections with customers — all in one place.',
  },
  '/blog': {
    title: 'Blog | Guides for UAE Social Media Sellers | Harmonies',
    description: 'Practical guides for UAE sellers on Instagram, TikTok and WhatsApp: licences, delivery, payments and growing your shop.',
  },
  '/ar/blog': {
    title: 'المدونة | أدلة للبائعين عبر وسائل التواصل في الإمارات | هارمونيز',
    description: 'أدلة عملية للبائعين في الإمارات عبر انستقرام وتيك توك وواتساب: الرخص، والتوصيل، والدفع، وتنمية متجرك.',
  },
  ...BLOG_META,
};
