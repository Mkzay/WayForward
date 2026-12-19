import type { CareerRoadmap } from "../types";

export const digitalPerformanceMarketing: CareerRoadmap = {
  id: "digital-performance-marketing",
  slug: "digital-performance-marketing",
  title: "Digital & Performance Marketing",
  summary:
    "Plan, execute, and measure acquisition campaigns across SEO, paid search/social, email funnels, and web analytics for local and global brands.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["media-story", "business-ops", "tech-data"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "dpm-1",
          label: "Marketing funnels & customer persona research",
          note: "Map awareness, consideration, conversion, and retention stages for one real Nigerian product.",
        },
        {
          id: "dpm-2",
          label: "Persuasive copywriting & clear offers",
          note: "Write scannable landing headlines, ad hooks, and honest CTAs tied to user outcomes.",
        },
      ],
      optionalBranches: [
        {
          id: "dpm-b1",
          label: "Audience Interviews",
          note: "Collect real phrasing from customers so ad copy sounds natural rather than corporate.",
        },
      ],
      nigeriaRemoteNote:
        "Every Nigerian SME, fintech, and remote SaaS needs predictable customer acquisition — measuring results beats posting blindly every time.",
      marketHighlights: ["Acquisition Funnels", "Direct-Response Copy"],
      resources: [
        {
          title: "HubSpot Academy Free Marketing Courses",
          url: "https://academy.hubspot.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "Google Skillshop Free Training",
          url: "https://skillshop.withgoogle.com/",
          cost: "free",
          type: "course",
        },
      ],
    },
    {
      id: "late-undergrad",
      levelLabel: "300L–400L",
      title: "Core Skills",
      skills: [
        {
          id: "dpm-3",
          label: "SEO fundamentals & search-intent content",
          note: "Research keywords, structure helpful landing pages, and track organic impressions.",
        },
        {
          id: "dpm-4",
          label: "Paid ads structure (Google Ads / Meta campaigns)",
          note: "Understand audience targeting, creative testing, CAC, ROAS, and budget pacing.",
        },
        {
          id: "dpm-5",
          label: "Analytics & conversion tracking (GA4 / UTM)",
          note: "Tag campaigns properly and report which channels drive real signups or sales.",
        },
      ],
      optionalBranches: [
        {
          id: "dpm-b2",
          label: "ARCON Advertising Compliance",
          note: "If working inside Nigerian ad agencies, explore ARCON's Student & Associate (ARPA) tracks.",
        },
      ],
      nigeriaRemoteNote:
        "In Nigeria, ARCON regulates advertising and marketing communications practice; knowing basic ethical/regulatory rules protects agencies and clients.",
      marketHighlights: ["GA4 & Paid Ads", "ARCON Awareness"],
      resources: [
        {
          title: "Google Skillshop (Ads & Analytics)",
          url: "https://skillshop.withgoogle.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "ARCON Student / ARPA Portal",
          url: "https://advertcouncil.gov.ng",
          cost: "low_cost",
          type: "cert",
        },
      ],
    },
    {
      id: "siwes-nysc",
      levelLabel: "SIWES / NYSC",
      title: "Practical Proof",
      skills: [
        {
          id: "dpm-6",
          label: "Run 1 real small-budget or organic campaign",
          note: "Partner with a campus brand, SME, or NGO; document baseline, hypotheses, spend, and lift.",
        },
        {
          id: "dpm-7",
          label: "Build a clean marketing results dashboard",
          note: "Summarize clicks, conversions, bounce rate, and lessons learned on one visual page.",
        },
      ],
      optionalBranches: [
        {
          id: "dpm-b3",
          label: "Email Retention Flows",
          note: "Set up a 3-email welcome sequence and track open and click-through improvements.",
        },
      ],
      nigeriaRemoteNote:
        "Use NYSC PPA or freelance micro-projects with local businesses to generate real before/after conversion numbers — even small SME wins unlock remote retainers.",
      marketHighlights: ["Live Campaign Proof", "KPI Dashboards"],
      resources: [
        {
          title: "HubSpot Academy Certifications",
          url: "https://academy.hubspot.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "NYSC Official Scheme Portal",
          url: "https://www.nysc.gov.ng",
          cost: "free",
          type: "guide",
        },
      ],
    },
    {
      id: "fresh-grad",
      levelLabel: "Fresh Grad",
      title: "Market Entry",
      skills: [
        {
          id: "dpm-8",
          label: "Compile a 2-case-study Growth Portfolio",
          note: "Highlight problem, channel mix, test results, and what you'd scale or kill next.",
        },
        {
          id: "dpm-9",
          label: "Apply to agency, startup & remote growth roles",
          note: "Target titles: Digital Marketer, Performance Marketing Associate, SEO Specialist, Growth Assistant.",
        },
      ],
      optionalBranches: [
        {
          id: "dpm-b4",
          label: "B2B SaaS Demand Gen",
          note: "Focus on LinkedIn, content funnels, and lead scoring for higher-value global remote teams.",
        },
      ],
      nigeriaRemoteNote:
        "Combine Lagos agency/startup roles for speed of learning with remote freelance SEO or paid-media accounts once your reporting habits are sharp.",
      marketHighlights: ["Agencies & Fintech", "Remote Freelance"],
      resources: [
        {
          title: "Google Skillshop Official Path",
          url: "https://skillshop.withgoogle.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "Coursera Financial Aid (Digital Marketing)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
