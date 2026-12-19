import type { CareerRoadmap } from "../types";

export const uxWritingContentDesign: CareerRoadmap = {
  id: "ux-writing-content-design",
  slug: "ux-writing-content-design",
  title: "UX Writing & Content Design",
  summary:
    "Write clear product microcopy, onboarding flows, error messages, and information architecture that make digital products effortless to use.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["media-story", "tech-data"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "uxw-1",
          label: "Clarity, brevity & plain-language editing",
          note: "Cut filler words so every button label, helper line, and headline earns its pixels.",
        },
        {
          id: "uxw-2",
          label: "Usability heuristics & human-centered reading",
          note: "Understand how real users scan mobile screens under distraction, low trust, or errors.",
        },
      ],
      optionalBranches: [
        {
          id: "uxw-b1",
          label: "Voice & Tone Charts",
          note: "Practice adjusting tone between celebration states, onboarding, and stressful payment errors.",
        },
      ],
      nigeriaRemoteNote:
        "Editorial and communication instincts transfer directly into UX Writing — applying clear writing inside apps, fintech checkout flows, and SaaS dashboards.",
      marketHighlights: ["Plain Language", "Fintech Clarity"],
      resources: [
        {
          title: "Nielsen Norman Group Articles",
          url: "https://www.nngroup.com/articles/",
          cost: "free",
          type: "guide",
        },
        {
          title: "UX Writing Hub Free Intro Course",
          url: "https://course.uxwritinghub.com",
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
          id: "uxw-3",
          label: "Microcopy patterns (CTAs, forms, empty & error states)",
          note: "Write actionable error messages that state what happened and how to recover immediately.",
        },
        {
          id: "uxw-4",
          label: "Content testing & usability research basics",
          note: "Run quick comprehension checks with 5 real users to spot confusing labels.",
        },
        {
          id: "uxw-5",
          label: "Basic Figma frames & design handoff",
          note: "Edit real copy directly inside mockups so line lengths and truncation break nowhere.",
        },
      ],
      optionalBranches: [
        {
          id: "uxw-b2",
          label: "Localization & Nigerian Context",
          note: "Write trust-building copy for mobile-first African payments, KYC, and low-data states.",
        },
      ],
      nigeriaRemoteNote:
        "This niche has lower applicant crowding than UI design alone while staying highly remote-friendly across fintech, edtech, and B2B SaaS.",
      marketHighlights: ["Microcopy Craft", "Low Saturation"],
      resources: [
        {
          title: "Daily UX Writing Challenge (15 Days)",
          url: "https://dailyuxwriting.com",
          cost: "free",
          type: "course",
        },
        {
          title: "NN/g Free UX Research Templates",
          url: "https://www.nngroup.com/articles/templates-ux-research/",
          cost: "free",
          type: "guide",
        },
      ],
    },
    {
      id: "siwes-nysc",
      levelLabel: "SIWES / NYSC",
      title: "Practical Proof",
      skills: [
        {
          id: "uxw-6",
          label: "Publish 3 before/after UX writing case studies",
          note: "Audit real onboarding or payment errors, explain user friction, and show improved copy.",
        },
        {
          id: "uxw-7",
          label: "Complete the 15-day UX Writing Challenge",
          note: "Turn your best 5 prompts into crisp annotated screen mockups showing your rationale.",
        },
      ],
      optionalBranches: [
        {
          id: "uxw-b3",
          label: "Technical Docs Bonus",
          note: "Add help-center articles or API quickstart clarity to widen remote SaaS opportunities.",
        },
      ],
      nigeriaRemoteNote:
        "Collaborate with student developers or designers during campus hackathons or NYSC — one real shipped app screen beats ten isolated writing prompts.",
      marketHighlights: ["3 Case Studies", "Real App Collab"],
      resources: [
        {
          title: "Daily UX Writing Challenge",
          url: "https://dailyuxwriting.com",
          cost: "free",
          type: "course",
        },
        {
          title: "MDN Web Docs (Accessibility Copy)",
          url: "https://developer.mozilla.org/",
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
          id: "uxw-8",
          label: "Build a crisp, scannable Content Design portfolio",
          note: "Lead with problem, constraints, user feedback, and final copy — never walls of text.",
        },
        {
          id: "uxw-9",
          label: "Apply to UX Writer, Content Designer & Product Copy roles",
          note: "Pitch Nigerian fintechs, SaaS startups, and global remote product-design agencies.",
        },
      ],
      optionalBranches: [
        {
          id: "uxw-b4",
          label: "Content Strategy Growth",
          note: "Expand into product content systems, style guides, and AI/assistant prompt copy.",
        },
      ],
      nigeriaRemoteNote:
        "Clean English clarity plus mobile-first user empathy gives strong leverage on global remote product and content design teams.",
      marketHighlights: ["Fintech & SaaS", "Global Remote Design"],
      resources: [
        {
          title: "Nielsen Norman Group Articles",
          url: "https://www.nngroup.com/articles/",
          cost: "free",
          type: "guide",
        },
        {
          title: "Coursera Financial Aid (UX Design)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
