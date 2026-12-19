import type { CareerRoadmap } from "../types";

export const productMarketingGrowth: CareerRoadmap = {
  id: "product-marketing-growth",
  slug: "product-marketing-growth",
  title: "Product Marketing & Growth Storytelling",
  summary:
    "Connect customer insights to product positioning, launch playbooks, sales enablement, and clear messaging for Nigerian and global SaaS teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["media-story", "business-ops"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "pmm-1",
          label: "Value propositions & competitive positioning",
          note: "Explain who a product is for, what problem it beats, and why users switch from alternatives.",
        },
        {
          id: "pmm-2",
          label: "Customer interviews & voice-of-customer notes",
          note: "Capture real objections and buying triggers directly from user conversations.",
        },
      ],
      optionalBranches: [
        {
          id: "pmm-b1",
          label: "Landing Page Audits",
          note: "Rewrite homepages of 5 startups to clarify the hero promise and target audience.",
        },
      ],
      nigeriaRemoteNote:
        "Product Marketing sits right where clear storytelling meets product strategy — high demand in B2B fintech, SaaS, and remote startups.",
      marketHighlights: ["SaaS Positioning", "Voice of Customer"],
      resources: [
        {
          title: "Product School Free Guides",
          url: "https://productschool.com/",
          cost: "free",
          type: "guide",
        },
        {
          title: "HubSpot Academy Free Courses",
          url: "https://academy.hubspot.com/",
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
          id: "pmm-3",
          label: "Go-to-Market (GTM) launch checklists",
          note: "Coordinate target segment, messaging doc, release email, landing page, and launch KPIs.",
        },
        {
          id: "pmm-4",
          label: "Sales enablement (battlecards & case studies)",
          note: "Create crisp 1-page objection guides and customer-proof stories sales teams actually use.",
        },
        {
          id: "pmm-5",
          label: "Activation & funnel messaging analytics",
          note: "Track whether sharper onboarding emails or landing copy improve signups and retention.",
        },
      ],
      optionalBranches: [
        {
          id: "pmm-b2",
          label: "PLG Onboarding Copy",
          note: "Combine product-led growth thinking with concise in-app tooltips and upgrade prompts.",
        },
      ],
      nigeriaRemoteNote:
        "Understanding both messaging and simple product metrics makes you much rarer than a traditional social-media marketer.",
      marketHighlights: ["GTM Launches", "Sales Enablement"],
      resources: [
        {
          title: "Pendo Free Product Learning Lab",
          url: "https://www.pendo.io/learninglab/",
          cost: "free",
          type: "course",
        },
        {
          title: "Mind the Product Community",
          url: "https://www.mindtheproduct.com/",
          cost: "free",
          type: "community",
        },
      ],
    },
    {
      id: "siwes-nysc",
      levelLabel: "SIWES / NYSC",
      title: "Practical Proof",
      skills: [
        {
          id: "pmm-6",
          label: "Write 2 full mock GTM launch teardowns",
          note: "Include positioning doc, target persona, launch calendar, and sample landing/email copy.",
        },
        {
          id: "pmm-7",
          label: "Publish 1 real customer or startup case study",
          note: "Interview a small business or product builder and document concrete before/after outcomes.",
        },
      ],
      optionalBranches: [
        {
          id: "pmm-b3",
          label: "Digital Marketing Overlap",
          note: "Verify your messaging with live Google/Meta test metrics to prove commercial rigor.",
        },
      ],
      nigeriaRemoteNote:
        "Remote PMM teams love hiring writers who have already dissected their market and drafted a sharp positioning memo before the first interview.",
      marketHighlights: ["2 GTM Playbooks", "Case Study Proof"],
      resources: [
        {
          title: "Google Skillshop Free Analytics",
          url: "https://skillshop.withgoogle.com/",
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
          id: "pmm-8",
          label: "Package a clean PMM portfolio (decks + copy + metrics)",
          note: "Organize 3 concise pieces showing thinking, crisp writing, and business impact.",
        },
        {
          id: "pmm-9",
          label: "Apply to Associate PMM, Growth & Lifecycle roles",
          note: "Target African fintech/B2B startups and global remote SaaS teams hiring async marketers.",
        },
      ],
      optionalBranches: [
        {
          id: "pmm-b4",
          label: "Product Comms Specialization",
          note: "Grow into launch PR, customer advocacy, and international expansion messaging.",
        },
      ],
      nigeriaRemoteNote:
        "Many graduates enter via Content/Lifecycle Marketing or Sales Enablement inside Lagos startups and move directly into full Product Marketing within a year.",
      marketHighlights: ["Associate PMM", "Remote SaaS"],
      resources: [
        {
          title: "HubSpot Academy Free Certifications",
          url: "https://academy.hubspot.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "Coursera Financial Aid (Marketing Strategy)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
