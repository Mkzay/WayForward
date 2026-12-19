import type { CareerRoadmap } from "../types";

export const talentAcquisitionRecruiting: CareerRoadmap = {
  id: "talent-acquisition-recruiting",
  slug: "talent-acquisition-recruiting",
  title: "Global Talent Acquisition & Technical Recruiting",
  summary:
    "Source candidates, run structured interviews, manage ATS pipelines, and help Nigerian and global remote startups hire reliably.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["people-org", "media-story"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "ta-1",
          label: "Job-description breakdown & role calibration",
          note: "Separate true must-have competencies from noisy wishlist bullets in any job post.",
        },
        {
          id: "ta-2",
          label: "Structured interviewing & candidate experience",
          note: "Write unbiased rubric questions and send timely, respectful candidate updates.",
        },
      ],
      optionalBranches: [
        {
          id: "ta-b1",
          label: "Campus Hiring Support",
          note: "Volunteer with career fairs or student clubs to practice screening and interview coordination.",
        },
      ],
      nigeriaRemoteNote:
        "Recruiting rewards crisp writing, fast follow-through, and genuine curiosity about people — one of the most accessible remote-ready people tracks.",
      marketHighlights: ["Structured Rubrics", "Remote-Friendly"],
      resources: [
        {
          title: "SHRM HR Tools & Interview Samples",
          url: "https://www.shrm.org/topics-tools/tools",
          cost: "free",
          type: "guide",
        },
        {
          title: "CIPD Free Practice Guides",
          url: "https://www.cipd.org/uk/knowledge/guides/",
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
          id: "ta-3",
          label: "Boolean search & outbound candidate sourcing",
          note: "Find strong specialists across LinkedIn, GitHub, and public portfolios using Boolean strings.",
        },
        {
          id: "ta-4",
          label: "ATS pipeline hygiene & funnel metrics",
          note: "Track outreach response rate, pass-through ratios, time-to-fill, and drop-off causes.",
        },
        {
          id: "ta-5",
          label: "Personalized outreach copywriting",
          note: "Write short, specific messages tied to a candidate's actual work instead of blast templates.",
        },
      ],
      optionalBranches: [
        {
          id: "ta-b2",
          label: "Technical Role Literacy",
          note: "Learn the difference between frontend, backend, DevOps, data, and QA roles before sourcing.",
        },
      ],
      nigeriaRemoteNote:
        "African and global startups love sourcers who can spot real talent in Lagos, Nairobi, or Europe without spamming hiring managers with weak resumes.",
      marketHighlights: ["Boolean Sourcing", "ATS Pipelines"],
      resources: [
        {
          title: "roadmap.sh Tech Role Overviews",
          url: "https://roadmap.sh/",
          cost: "free",
          type: "guide",
        },
        {
          title: "HubSpot Academy Free Communication Courses",
          url: "https://academy.hubspot.com/",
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
          id: "ta-6",
          label: "Build a mock sourcing & shortlist case study",
          note: "Pick one live job post, source 10 realistic profiles, score them on a rubric, and justify top 3.",
        },
        {
          id: "ta-7",
          label: "Coordinate interviews or hiring at PPA / agency",
          note: "Track scheduling speed, candidate feedback, and successful placements anonymously.",
        },
      ],
      optionalBranches: [
        {
          id: "ta-b3",
          label: "CIPM Student Membership",
          note: "Keep optional CIPM alignment open if you want to pivot back into broader Nigerian HR later.",
        },
      ],
      nigeriaRemoteNote:
        "Showing a hiring manager a real anonymized sourcing shortlist proves you can do the job on day one — far stronger than listing 'good communication skills'.",
      marketHighlights: ["Sourcing Case Study", "Agency Internships"],
      resources: [
        {
          title: "CIPM Nigeria Official Portal",
          url: "https://cipmnigeria.org",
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
          id: "ta-8",
          label: "Publish a concise recruiting metrics portfolio",
          note: "Show sample scorecards, Boolean strings, outreach snippets, and funnel conversion tracking.",
        },
        {
          id: "ta-9",
          label: "Apply to Talent Sourcer, Coordinator & Agency roles",
          note: "Look at African talent platforms, Nigerian tech firms, and remote recruitment agencies.",
        },
      ],
      optionalBranches: [
        {
          id: "ta-b4",
          label: "Remote Executive / Niche Recruiting",
          note: "Specialize in hard-to-hire niches (data, fintech, cloud) for higher contract commissions.",
        },
      ],
      nigeriaRemoteNote:
        "Recruitment agencies and remote-first startups often hire junior Talent Sourcers or Recruiting Coordinators remotely with clear path to full-cycle Talent Partner.",
      marketHighlights: ["Talent Sourcer", "Global Agencies"],
      resources: [
        {
          title: "CIPD Study Resources",
          url: "https://www.cipd.org/uk/membership/students/study-resources/",
          cost: "free",
          type: "guide",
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
