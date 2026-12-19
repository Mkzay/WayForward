import type { CareerRoadmap } from "../types";

export const technicalProductManagement: CareerRoadmap = {
  id: "technical-product-management",
  slug: "technical-product-management",
  title: "Product Management",
  summary:
    "Align customer problems, technical trade-offs, and business goals to ship useful digital products and internal tools across startups and remote teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["systems-building", "business-ops", "tech-data", "people-org"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "pm-1",
          label: "User problem discovery & structured interviews",
          note: "Ask open questions about real behavior instead of pitching solutions too early.",
        },
        {
          id: "pm-2",
          label: "Clear writing (1-page product briefs & memos)",
          note: "Summarize user pain, target metric, constraints, and non-goals on one crisp page.",
        },
      ],
      optionalBranches: [
        {
          id: "pm-b1",
          label: "Product Teardowns",
          note: "Dissect onboarding flows of Nigerian fintechs (Paystack, PiggyVest, Moniepoint) weekly.",
        },
      ],
      nigeriaRemoteNote:
        "Strong PMs come from engineering, business, people, and science backgrounds alike — clarity of thinking and empathy for real users matter most.",
      marketHighlights: ["User Discovery", "Fintech Teardowns"],
      resources: [
        {
          title: "Product School Free Resources",
          url: "https://productschool.com/",
          cost: "free",
          type: "guide",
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
      id: "late-undergrad",
      levelLabel: "300L–500L",
      title: "Core Skills",
      skills: [
        {
          id: "pm-3",
          label: "Prioritization frameworks & roadmapping",
          note: "Weigh user impact, engineering effort, and risk transparently instead of listing wishlists.",
        },
        {
          id: "pm-4",
          label: "PRDs, acceptance criteria & edge-case thinking",
          note: "Define happy path, empty states, errors, and measurable success criteria clearly.",
        },
        {
          id: "pm-5",
          label: "Product metrics & basic SQL/funnel analysis",
          note: "Measure activation, retention, and task completion to verify whether a launch worked.",
        },
      ],
      optionalBranches: [
        {
          id: "pm-b2",
          label: "Technical Fluency (APIs & Systems)",
          note: "Understand client/server constraints, API limits, and release risks without writing all code.",
        },
        {
          id: "pm-b3",
          label: "Product Operations Track",
          note: "Focus on cross-team rituals, launch checklists, and structured feedback loops.",
        },
      ],
      nigeriaRemoteNote:
        "Nigerian startups rarely hand fresh grads a big-title PM slot without proof — showing real shipped side-projects or internal ops tools separates you immediately.",
      marketHighlights: ["PRDs & Metrics", "Product Ops Bridge"],
      resources: [
        {
          title: "Pendo Free Product Learning Lab",
          url: "https://www.pendo.io/learninglab/",
          cost: "free",
          type: "course",
        },
        {
          title: "Nielsen Norman Group UX Articles",
          url: "https://www.nngroup.com/articles/",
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
          id: "pm-6",
          label: "Ship 1 cross-functional project end-to-end",
          note: "Partner with a developer/designer (or build no-code) and document discovery → launch → metrics.",
        },
        {
          id: "pm-7",
          label: "Write 2 public product case studies",
          note: "Show the trade-offs you cut, what surprised you in user feedback, and what you'd change.",
        },
      ],
      optionalBranches: [
        {
          id: "pm-b4",
          label: "NYSC Operations / CS Bridge",
          note: "Use support, operations, or QA roles during NYSC to collect real user pain data for PM pivots.",
        },
      ],
      nigeriaRemoteNote:
        "Many strong Nigerian PMs enter through adjacent doors — Associate PM, Product Ops, Business Analyst, or Technical Support — then move into full ownership inside 12 months.",
      marketHighlights: ["Shipped Proof", "Adjacent Entry Doors"],
      resources: [
        {
          title: "Mind the Product Talks & Guides",
          url: "https://www.mindtheproduct.com/",
          cost: "free",
          type: "community",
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
          id: "pm-8",
          label: "Rehearse product-sense & execution interviews",
          note: "Think aloud through target users, core metrics, MVP scoping, and launch risks.",
        },
        {
          id: "pm-9",
          label: "Target APM, Product Ops & Junior PM roles",
          note: "Send hiring managers a sharp 1-page teardown of a real gap in their product.",
        },
      ],
      optionalBranches: [
        {
          id: "pm-b5",
          label: "Remote Async PM",
          note: "Build strong written status updates and Loom walkthroughs for distributed global teams.",
        },
      ],
      nigeriaRemoteNote:
        "Combine applications to Lagos fintech/B2B SaaS teams with global remote Product Ops and Associate PM fellowships where crisp writing shines.",
      marketHighlights: ["APM & Product Ops", "Lagos SaaS & Remote"],
      resources: [
        {
          title: "Product School Templates & Guides",
          url: "https://productschool.com/",
          cost: "free",
          type: "guide",
        },
        {
          title: "Coursera Financial Aid (Product Management)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
