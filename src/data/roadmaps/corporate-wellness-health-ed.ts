import type { CareerRoadmap } from "../types";

export const corporateWellnessHealthEd: CareerRoadmap = {
  id: "corporate-wellness-health-ed",
  slug: "corporate-wellness-health-ed",
  title: "Corporate Wellness & Health Education",
  summary:
    "Design workplace wellness initiatives, preventive health workshops, and employee wellbeing programs for Nigerian HMOs, corporates, and distributed teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["health-wellness", "people-org", "business-ops"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "cwh-1",
          label: "Lifestyle disease & preventive health fundamentals",
          note: "Master evidence-based basics on stress, ergonomics, sleep, nutrition, and physical activity.",
        },
        {
          id: "cwh-2",
          label: "Clear health communication & facilitation",
          note: "Translate medical guidelines into plain, practical habits adults actually follow.",
        },
      ],
      optionalBranches: [
        {
          id: "cwh-b1",
          label: "Ergonomics Basics",
          note: "Audit desk posture and movement breaks for knowledge workers and remote teams.",
        },
      ],
      nigeriaRemoteNote:
        "Corporate employers care about reducing burnout, absenteeism, and preventable health claims — frame your degree around practical behavior change, not just classroom teaching.",
      marketHighlights: ["Preventive Health", "Adult Learning"],
      resources: [
        {
          title: "OpenStax Anatomy & Physiology 2e",
          url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction",
          cost: "free",
          type: "guide",
        },
        {
          title: "OpenWHO Free Health Courses",
          url: "https://openwho.org",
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
          id: "cwh-3",
          label: "Wellness program design & annual calendars",
          note: "Build a quarterly plan covering fitness challenges, mental wellbeing, and awareness days.",
        },
        {
          id: "cwh-4",
          label: "Basic survey design & spreadsheet tracking",
          note: "Measure participation rates, satisfaction scores, and program ROI with Google Sheets or Excel.",
        },
        {
          id: "cwh-5",
          label: "Vendor & HMO stakeholder coordination",
          note: "Learn how HR teams coordinate screening partners, gyms, and wellness speakers.",
        },
      ],
      optionalBranches: [
        {
          id: "cwh-b2",
          label: "Remote Team Wellbeing",
          note: "Design async wellness challenges and burnout check-ins for distributed global companies.",
        },
      ],
      nigeriaRemoteNote:
        "Nigerian HMOs, banks, telcos, and fintech HR teams run regular employee wellness activations — strong overlap with People Ops makes you doubly valuable.",
      marketHighlights: ["Nigerian HMOs", "HR / People Ops Overlap"],
      resources: [
        {
          title: "WHO Academy Learning Platform",
          url: "https://whoacademy.org",
          cost: "free",
          type: "course",
        },
        {
          title: "SHRM Free HR Tools & Samples",
          url: "https://www.shrm.org/topics-tools/tools",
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
          id: "cwh-6",
          label: "Run one live workplace or campus wellness pilot",
          note: "Deliver a 4-week step challenge or health seminar and track attendance and feedback.",
        },
        {
          id: "cwh-7",
          label: "Add workplace First Aid & BLS readiness",
          note: "Employers prioritize coordinators who can also serve on office health & safety committees.",
        },
      ],
      optionalBranches: [
        {
          id: "cwh-b3",
          label: "NYSC Health & Safety CDS",
          note: "Document outreach workshops with real participant counts and post-session surveys.",
        },
      ],
      nigeriaRemoteNote:
        "During NYSC, pitch a monthly wellness session to your PPA's HR lead — one measured pilot gives you stronger proof than a generic CV summary.",
      marketHighlights: ["Workplace Pilot", "NYSC PPA Leverage"],
      resources: [
        {
          title: "Nigerian Red Cross Workplace First Aid",
          url: "https://www.redcrossnigeria.org",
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
          id: "cwh-8",
          label: "Build a 2-page Corporate Wellness Portfolio Deck",
          note: "Include your sample 90-day company calendar, pilot outcomes, and facilitation photos.",
        },
        {
          id: "cwh-9",
          label: "Apply to HMO, HR wellness & remote coordinator roles",
          note: "Search titles like Employee Experience, Wellbeing Coordinator, and Health Education Officer.",
        },
      ],
      optionalBranches: [
        {
          id: "cwh-b4",
          label: "EHS / HSE Bridge",
          note: "Pair workplace wellness with occupational safety basics to expand into manufacturing/oil & gas.",
        },
      ],
      nigeriaRemoteNote:
        "Start locally inside Lagos HMOs, banks, or fast-growing startups; remote-ready openings often sit inside People Ops and distributed employee-experience teams.",
      marketHighlights: ["Lagos Corporates", "Employee Experience"],
      resources: [
        {
          title: "CIPD Free Practice Guides",
          url: "https://www.cipd.org/uk/knowledge/guides/",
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
