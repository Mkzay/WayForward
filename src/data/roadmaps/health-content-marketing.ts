import type { CareerRoadmap } from "../types";

export const healthContentMarketing: CareerRoadmap = {
  id: "health-content-marketing",
  slug: "health-content-marketing",
  title: "Health & Science Content Marketing",
  summary:
    "Translate credible health, fitness, and science knowledge into clear SEO articles, social campaigns, and patient education for health-tech and wellness brands.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["health-wellness", "media-story"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "hcm-1",
          label: "Plain-language science & health writing",
          note: "Rewrite dense textbook concepts into accurate, empathetic, jargon-free articles.",
        },
        {
          id: "hcm-2",
          label: "Source checking & evidence citation",
          note: "Back health claims with primary bodies (WHO, OpenStax, peer-reviewed journals) — zero hype.",
        },
      ],
      optionalBranches: [
        {
          id: "hcm-b1",
          label: "Medical Ethics Basics",
          note: "Never diagnose or promise cures; clearly distinguish education from clinical medical advice.",
        },
      ],
      nigeriaRemoteNote:
        "Health-tech startups and global wellness publishers value writers who already understand biology, exercise science, or microbiology — accuracy is your unfair edge.",
      marketHighlights: ["Credible Writing", "Evidence-Backed"],
      resources: [
        {
          title: "OpenStax Anatomy & Physiology 2e",
          url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction",
          cost: "free",
          type: "guide",
        },
        {
          title: "OpenWHO Resource Library",
          url: "https://openwho.org",
          cost: "free",
          type: "guide",
        },
      ],
    },
    {
      id: "late-undergrad",
      levelLabel: "300L–400L",
      title: "Core Skills",
      skills: [
        {
          id: "hcm-3",
          label: "SEO structure & search-intent briefs",
          note: "Structure headings, FAQs, and internal links so real patient/fitness questions rank on Google.",
        },
        {
          id: "hcm-4",
          label: "Content marketing funnels & newsletters",
          note: "Map awareness posts, educational guides, and trust-building email sequences.",
        },
        {
          id: "hcm-5",
          label: "Basic content analytics & performance review",
          note: "Read click-through rate, engagement time, and top-performing topics.",
        },
      ],
      optionalBranches: [
        {
          id: "hcm-b2",
          label: "Short-Form Health Explainers",
          note: "Script crisp 60-second educational videos for Instagram, TikTok, or YouTube Shorts.",
        },
      ],
      nigeriaRemoteNote:
        "This is one of the fastest remote-ready transitions from science or health education — you can start publishing and building samples from your phone or laptop before graduation.",
      marketHighlights: ["Remote-Friendly", "Health-Tech Startups"],
      resources: [
        {
          title: "HubSpot Academy Free Content Courses",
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
      id: "siwes-nysc",
      levelLabel: "SIWES / NYSC",
      title: "Practical Proof",
      skills: [
        {
          id: "hcm-6",
          label: "Publish 5 portfolio articles with real citations",
          note: "Host clean writing samples showing research depth, readability, and strong formatting.",
        },
        {
          id: "hcm-7",
          label: "Run one measurable health content series",
          note: "Help a clinic, pharmacy, NGO, or campus health club grow reach or newsletter signups.",
        },
      ],
      optionalBranches: [
        {
          id: "hcm-b3",
          label: "ARCON Ad-Compliance Awareness",
          note: "Learn basic marketing-comms compliance rules if producing Nigerian health ads.",
        },
      ],
      nigeriaRemoteNote:
        "Remote editors rarely ask for a degree transcript first — they open your portfolio links and judge clarity, factual accuracy, and deadline discipline within 30 seconds.",
      marketHighlights: ["5 Published Clips", "Measurable Reach"],
      resources: [
        {
          title: "ARCON Compliance Guide",
          url: "https://advertcouncil.gov.ng",
          cost: "free",
          type: "guide",
        },
        {
          title: "Nielsen Norman Group Writing Articles",
          url: "https://www.nngroup.com/articles/",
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
          id: "hcm-8",
          label: "Package a focused health-writing portfolio site",
          note: "Feature your 3 strongest pieces, topic niches, and 1-sentence outcomes/metrics.",
        },
        {
          id: "hcm-9",
          label: "Pitch Nigerian health-tech & remote content agencies",
          note: "Send short, personalized pitches with one concrete article improvement idea.",
        },
      ],
      optionalBranches: [
        {
          id: "hcm-b4",
          label: "UX / Product Health Copy",
          note: "Specialize in onboarding screens and patient-app microcopy for digital health products.",
        },
      ],
      nigeriaRemoteNote:
        "Target Nigerian telemedicine/wellness brands alongside remote freelance content retainers — strong science literacy helps you command better rates than generalist writers.",
      marketHighlights: ["Freelance Retainers", "Telemedicine Brands"],
      resources: [
        {
          title: "HubSpot Academy Certifications",
          url: "https://academy.hubspot.com/",
          cost: "free",
          type: "course",
        },
        {
          title: "Coursera Financial Aid",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
