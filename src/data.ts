export type GuidePage = {
  id: string;
  title: string;
  slug: string;
};

export type GuideSection = {
  id: string;
  title: string;
  icon: string;
  pages: GuidePage[];
};

export type Guide = {
  id: string;
  title: string;
  companyName: string;
  logoUrl: string;
  sections: GuideSection[];
};

export const benefitsGuide: Guide = {
  id: "guide-2026",
  title: "2026 Benefits Guide",
  companyName: "Acme Corporation",
  logoUrl: "https://via.placeholder.com/120x40?text=ACME",
  sections: [
    {
      id: "section-welcome",
      title: "Welcome",
      icon: "👋",
      pages: [
        { id: "page-intro", title: "Introduction", slug: "introduction" },
        { id: "page-whats-new", title: "What's New in 2026", slug: "whats-new" },
        { id: "page-timeline", title: "Enrollment Timeline", slug: "timeline" },
      ],
    },
    {
      id: "section-medical",
      title: "Medical",
      icon: "🏥",
      pages: [
        { id: "page-medical-overview", title: "Medical Overview", slug: "medical-overview" },
        { id: "page-hmo", title: "HMO Plan", slug: "hmo-plan" },
        { id: "page-ppo", title: "PPO Plan", slug: "ppo-plan" },
        { id: "page-hdhp", title: "HDHP with HSA", slug: "hdhp-hsa" },
        { id: "page-compare", title: "Compare Plans", slug: "compare-medical" },
      ],
    },
    {
      id: "section-dental-vision",
      title: "Dental & Vision",
      icon: "🦷",
      pages: [
        { id: "page-dental", title: "Dental Coverage", slug: "dental" },
        { id: "page-vision", title: "Vision Coverage", slug: "vision" },
      ],
    },
    {
      id: "section-financial",
      title: "Financial Benefits",
      icon: "💰",
      pages: [
        { id: "page-401k", title: "401(k) Retirement", slug: "401k" },
        { id: "page-hsa", title: "Health Savings Account", slug: "hsa" },
        { id: "page-fsa", title: "Flexible Spending", slug: "fsa" },
        { id: "page-life", title: "Life Insurance", slug: "life-insurance" },
        { id: "page-disability", title: "Disability Coverage", slug: "disability" },
      ],
    },
    {
      id: "section-wellbeing",
      title: "Wellbeing",
      icon: "🧘",
      pages: [
        { id: "page-eap", title: "Employee Assistance", slug: "eap" },
        { id: "page-wellness", title: "Wellness Programs", slug: "wellness" },
        { id: "page-gym", title: "Gym Membership", slug: "gym" },
      ],
    },
    {
      id: "section-time-off",
      title: "Time Off",
      icon: "🏖️",
      pages: [
        { id: "page-pto", title: "PTO Policy", slug: "pto" },
        { id: "page-holidays", title: "Company Holidays", slug: "holidays" },
        { id: "page-leave", title: "Leave of Absence", slug: "leave" },
      ],
    },
    {
      id: "section-resources",
      title: "Resources",
      icon: "📚",
      pages: [
        { id: "page-contacts", title: "Key Contacts", slug: "contacts" },
        { id: "page-glossary", title: "Glossary", slug: "glossary" },
        { id: "page-faq", title: "FAQs", slug: "faq" },
      ],
    },
  ],
};

export const getAllPages = (guide: Guide): GuidePage[] => {
  return guide.sections.flatMap((section) => section.pages);
};
