// Copy of the packages in the dashboard on 28 December 2026, shown only when
// the live ones can't be loaded (see src/planService.js).
export const BUILTIN_PLANS = [
  {
    id: "466a697e-9596-44d2-a45f-5c4ae02b55c5",
    name: "Marketplace",
    tagline: "Sell on Harmonies. Nothing is asked of your own marketing.",
    commission: 15,
    fee: 0,
    discountedFee: null,
    features: [
      "Your storefront and unlimited listings",
      "Orders, payments and delivery handled",
      "Personal onboarding and seller support",
      "Included in platform-wide and seasonal campaigns"
    ],
    includes: "",
    whatWeAsk: "Run your shop well. Accurate listings, orders on time, good service. That is all.",
    badges: [
      "No subscription",
      "No setup fees",
      "You pay only when you sell",
      "Payouts on request"
    ],
    recommended: false,
    noCommitments: true
  },
  {
    id: "3897fc9f-d278-4221-a06e-6bb0c8a91754",
    name: "Partner",
    tagline: "We put our marketing behind your brand. You help us build the marketplace.",
    commission: 13,
    fee: 0,
    discountedFee: null,
    features: [
      "Your brand featured in Harmonies campaigns and content",
      "Priority placement in curated Harmonies and the discover feed",
      "Influencer collaborations coordinated for your products",
      "A one-to-one Seller Success Session every month"
    ],
    includes: "Marketplace",
    whatWeAsk: "Run your shop well, and keep a light monthly presence on your own channels.",
    badges: [
      "No subscription",
      "No setup fees",
      "You pay only when you sell",
      "Payouts on request"
    ],
    recommended: true,
    noCommitments: false
  }
];
