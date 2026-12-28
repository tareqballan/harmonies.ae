// Built-in copies of the legal documents, shown only when the Harmonies API
// is unreachable or has nothing published (the live text comes from the API,
// see src/policyService.js). They are the published version 1.0, copied from
// apps/backend/Docs/Legal_Texts in the harmonies repository. When you replace
// them, set BUILTIN_EFFECTIVE_DATE to the effective date of that version.
import sellerAgreementEn from './seller-agreement.en.html?raw';
import sellerAgreementAr from './seller-agreement.ar.html?raw';
import termsEn from './terms-and-conditions.en.html?raw';
import termsAr from './terms-and-conditions.ar.html?raw';
import privacyEn from './privacy-policy.en.html?raw';
import privacyAr from './privacy-policy.ar.html?raw';
import deliveryReturnEn from './delivery-return-refund-policy.en.html?raw';
import deliveryReturnAr from './delivery-return-refund-policy.ar.html?raw';

export const BUILTIN_EFFECTIVE_DATE = '2026-12-27';

export const BUILTIN_HTML = {
  en: {
    'terms-and-conditions': termsEn,
    'privacy-policy': privacyEn,
    'delivery-return-refund-policy': deliveryReturnEn,
    'seller-agreement': sellerAgreementEn,
  },
  ar: {
    'terms-and-conditions': termsAr,
    'privacy-policy': privacyAr,
    'delivery-return-refund-policy': deliveryReturnAr,
    'seller-agreement': sellerAgreementAr,
  },
};
