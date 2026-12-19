import type { CareerRoadmap } from "../types";

export const prBrandStrategy: CareerRoadmap = {
  id: "pr-brand-strategy",
  slug: "pr-brand-strategy",
  title: "Public Relations & Brand Strategy (NIPR)",
  summary:
    "Shape corporate reputation, media relations, crisis communications, and brand narratives across Nigerian agencies, corporates, and global comms teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["media-story", "people-org"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "pr-1",
          label: "Press releases, media pitches & executive memos",
          note: "Write sharp inverted-pyramid releases editors can actually run with minimal edits.",
        },
        {
          id: "pr-2",
          label: "Audience & reputation research basics",
          note: "Analyze how Nigerian and global brands earn trust — and how tone-deaf responses backfire.",
        },
      ],
      optionalBranches: [
        {
          id: "pr-b1",
          label: "NIPR Campus Hub",
          note: "Connect with tertiary PR chapters early to understand statutory ethics and industry mentors.",
        },
      ],
      nigeriaRemoteNote:
        "NIPR is Nigeria's sole statutory regulator for public relations — building ethics and sharp writing early sets up long-term credibility.",
      marketHighlights: ["NIPR Ethics Base", "Media Writing"],
      resources: [
        {
          title: "NIPR Official Website",
          url: "https://www.niprng.org.ng",
          cost: "low_cost",
          type: "cert",
        },
        {
          title: "HubSpot Academy Free Inbound Courses",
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
          id: "pr-3",
          label: "Brand positioning & messaging pillars",
          note: "Define clear audience promise, proof points, and tone guidelines for a real brand.",
        },
        {
          id: "pr-4",
          label: "Crisis communication & stakeholder mapping",
          note: "Draft calm holding statements, internal FAQs, and escalation trees under tight deadlines.",
        },
        {
          id: "pr-5",
          label: "Earned-media tracking & sentiment reporting",
          note: "Measure reach, key-message pull-through, and reputation trends instead of vanity counts.",
        },
      ],
      optionalBranches: [
        {
          id: "pr-b2",
          label: "ARCON Integrated Comms",
          note: "Learn advertising-compliance rules when PR campaigns cross into paid media placements.",
        },
      ],
      nigeriaRemoteNote:
        "Integrated campaigns in Nigeria often intersect both NIPR (PR) and ARCON (advertising regulation) — understanding both protects corporate clients.",
      marketHighlights: ["Crisis Comms", "NIPR + ARCON"],
      resources: [
        {
          title: "ARCON Student / ARPA Portal",
          url: "https://advertcouncil.gov.ng",
          cost: "low_cost",
          type: "cert",
        },
        {
          title: "Nielsen Norman Group Strategy Articles",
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
          id: "pr-6",
          label: "Publish a brand & crisis comms mockup kit",
          note: "Include 1 brand messaging deck, 2 press releases, and 1 crisis-response simulation memo.",
        },
        {
          id: "pr-7",
          label: "Lead campus/NGO media outreach or NYSC comms",
          note: "Document real event coverage, partner outreach, or social engagement outcomes.",
        },
      ],
      optionalBranches: [
        {
          id: "pr-b3",
          label: "Young Professionals Hub",
          note: "Engage NIPR's PR Young Professionals Hub to expand referrals across Lagos and Abuja.",
        },
      ],
      nigeriaRemoteNote:
        "During NYSC, corporate comms units, fintech startups, and PR agencies look for graduates who can draft clean stakeholder updates fast with zero drama.",
      marketHighlights: ["Comms Mockup Kit", "NYSC Comms PPA"],
      resources: [
        {
          title: "NIPR Official Portal & Hubs",
          url: "https://www.niprng.org.ng",
          cost: "low_cost",
          type: "cert",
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
          id: "pr-8",
          label: "Curate a 3-piece PR & Brand Strategy portfolio",
          note: "Feature concise writing clips, campaign decks, and measurable media or community results.",
        },
        {
          id: "pr-9",
          label: "Apply to PR agencies, banks, startups & remote comms",
          note: "Explore Account Executive, Corporate Comms Officer, Brand Associate, and remote PR support.",
        },
      ],
      optionalBranches: [
        {
          id: "pr-b4",
          label: "Founder & Tech PR",
          note: "Specialize in thought leadership, ghostwriting, and launch PR for African/global startups.",
        },
      ],
      nigeriaRemoteNote:
        "Lagos agencies and corporates anchor local PR progression; remote startup roles frequently blend PR with executive ghostwriting and brand storytelling.",
      marketHighlights: ["Lagos PR Agencies", "Tech Comms Remote"],
      resources: [
        {
          title: "Google Skillshop (Brand & Measurement)",
          url: "https://skillshop.withgoogle.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "Coursera Financial Aid (Brand & PR)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
