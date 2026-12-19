import type { CareerRoadmap } from "../types";

export const peopleOpsHrGeneralist: CareerRoadmap = {
  id: "people-ops-hr-generalist",
  slug: "people-ops-hr-generalist",
  title: "People Operations & HR Generalist (CIPM)",
  summary:
    "Run onboarding, employee relations, policy compliance, performance cycles, and HR operations for Nigerian corporates and distributed startups.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["people-org", "business-ops"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "hr-1",
          label: "Employment lifecycle & Nigerian labor law basics",
          note: "Understand contracts, onboarding, leave, workplace grievance handling, and offboarding.",
        },
        {
          id: "hr-2",
          label: "Clear policy writing & confidential communication",
          note: "Draft respectful, unambiguous employee guidelines and meeting summaries.",
        },
      ],
      optionalBranches: [
        {
          id: "hr-b1",
          label: "Student HR Society Leadership",
          note: "Coordinate onboarding, events, or conflict resolution inside campus associations.",
        },
      ],
      nigeriaRemoteNote:
        "Strong employment-relations and policy fundamentals map cleanly onto both traditional Nigerian HR compliance and modern startup People Ops.",
      marketHighlights: ["Labor Relations Base", "Policy Writing"],
      resources: [
        {
          title: "CIPD Free Practice Guides",
          url: "https://www.cipd.org/uk/knowledge/guides/",
          cost: "free",
          type: "guide",
        },
        {
          title: "SHRM HR Tools & Samples",
          url: "https://www.shrm.org/topics-tools/tools",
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
          id: "hr-3",
          label: "Onboarding playbooks, HRIS & documentation",
          note: "Structure day-1 to day-90 checklists, employee files, and self-service FAQs.",
        },
        {
          id: "hr-4",
          label: "Performance management & compensation basics",
          note: "Support OKRs, review cycles, payroll inputs, and structured feedback templates.",
        },
        {
          id: "hr-5",
          label: "HR spreadsheets & people-metrics reporting",
          note: "Track headcount, time-to-hire, retention, and engagement survey themes cleanly.",
        },
      ],
      optionalBranches: [
        {
          id: "hr-b2",
          label: "CIPM Student Registration",
          note: "HRM/IRPM grads can request transcript-evaluated exemptions (commonly up to Intermediate II).",
        },
      ],
      nigeriaRemoteNote:
        "In Nigeria, CIPM membership carries strong credibility at banks, FMCGs, and conglomerates; startups also look closely at modern HRIS and async People Ops skills.",
      marketHighlights: ["CIPM Pathway", "HRIS & Metrics"],
      resources: [
        {
          title: "CIPM Nigeria Official Portal",
          url: "https://cipmnigeria.org",
          cost: "low_cost",
          type: "cert",
        },
        {
          title: "CIPD Student Study Resources",
          url: "https://www.cipd.org/uk/membership/students/study-resources/",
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
          id: "hr-6",
          label: "Create a sample 90-day onboarding & handbook kit",
          note: "Build an anonymized template covering policies, feedback check-ins, and FAQs.",
        },
        {
          id: "hr-7",
          label: "Log real HR admin or PPA coordination outcomes",
          note: "Document interview scheduling, records cleanup, or onboarding cohorts supported during NYSC.",
        },
      ],
      optionalBranches: [
        {
          id: "hr-b3",
          label: "CIPM Exemption Evaluation",
          note: "Verify exact transcript exemption stage and exam fees directly on cipmnigeria.org.",
        },
      ],
      nigeriaRemoteNote:
        "Use NYSC PPA in an HR/admin department to gain hands-on exposure to employee records, payroll inputs, and onboarding — document metrics without sharing personal data.",
      marketHighlights: ["Onboarding Kit", "NYSC HR PPA"],
      resources: [
        {
          title: "NYSC Official Scheme Portal",
          url: "https://www.nysc.gov.ng",
          cost: "free",
          type: "guide",
        },
        {
          title: "CIPM Exemption Guidelines",
          url: "https://cipmnigeria.org",
          cost: "low_cost",
          type: "cert",
        },
      ],
    },
    {
      id: "fresh-grad",
      levelLabel: "Fresh Grad",
      title: "Market Entry",
      skills: [
        {
          id: "hr-8",
          label: "Tailor CV for corporate HR vs. startup People Ops",
          note: "Lead with policy/CIPM progress for corporates; lead with HRIS, async ops & metrics for tech.",
        },
        {
          id: "hr-9",
          label: "Apply to HR Assistant, People Ops & Employee Exp roles",
          note: "Include remote-first African and global companies hiring async People Coordinators.",
        },
      ],
      optionalBranches: [
        {
          id: "hr-b4",
          label: "Global Remote Compliance",
          note: "Learn contractor vs. EOR basics to grow into distributed international People Ops.",
        },
      ],
      nigeriaRemoteNote:
        "Nigeria offers clear local HR ladders anchored by CIPM, while global startups increasingly hire detail-oriented remote People Operations Coordinators.",
      marketHighlights: ["Nigerian Corporates", "Distributed People Ops"],
      resources: [
        {
          title: "SHRM Certification & Career Guide",
          url: "https://www.shrm.org/learning-career/shrm-certification/shrm-certification-handbook",
          cost: "free",
          type: "guide",
        },
        {
          title: "Coursera Financial Aid (HR)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
