import type { CareerRoadmap } from "../types";

export const qaQcFoodPharma: CareerRoadmap = {
  id: "qa-qc-food-pharma",
  slug: "qa-qc-food-pharma",
  title: "QA/QC & Food/Pharma Safety (GMP/HACCP)",
  summary:
    "Ensure product safety, microbiological testing compliance, and quality documentation across Nigerian food, beverage, and pharmaceutical manufacturing plants.",
  marketTags: ["nigeria_local"],
  interestTags: ["health-wellness", "systems-building"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "qq-1",
          label: "Aseptic technique & microbiological culturing",
          note: "Master sterile handling, media prep, plating, staining, and contamination control.",
        },
        {
          id: "qq-2",
          label: "Lab notebook rigor & data integrity",
          note: "Record observations accurately, traceably, and immediately — the backbone of QA audits.",
        },
      ],
      optionalBranches: [
        {
          id: "qq-b1",
          label: "Lab Safety Basics",
          note: "Build confidence with biosafety levels, PPE, and chemical/waste disposal protocols.",
        },
      ],
      nigeriaRemoteNote:
        "QA/QC is primarily an on-site Nigerian industrial track (Lagos, Ogun, Ibadan, Kano manufacturing corridors) with strong long-term stability in FMCG and pharma.",
      marketHighlights: ["Lagos/Ogun Plants", "On-Site Lab Track"],
      resources: [
        {
          title: "Nigerian Society for Microbiology",
          url: "https://nsm.ng/",
          cost: "free",
          type: "community",
        },
        {
          title: "OpenWHO Biosafety & IPC Basics",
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
          id: "qq-3",
          label: "NAFDAC Good Manufacturing Practice (GMP)",
          note: "Understand premises hygiene, equipment calibration, raw-material control, and batch records.",
        },
        {
          id: "qq-4",
          label: "HACCP risk-based food safety plans",
          note: "Identify Critical Control Points (CCPs), monitoring logs, and corrective-action workflows.",
        },
        {
          id: "qq-5",
          label: "Standard Operating Procedures (SOPs) & CAPA",
          note: "Write clear step-by-step lab procedures and trace root causes when deviations occur.",
        },
      ],
      optionalBranches: [
        {
          id: "qq-b2",
          label: "Environmental Monitoring",
          note: "Learn air, water, and surface swab testing protocols inside clean production zones.",
        },
      ],
      nigeriaRemoteNote:
        "Familiarity with NAFDAC's GMP and FSAN/HACCP documentation immediately separates you from graduates who only know textbook theory.",
      marketHighlights: ["NAFDAC GMP", "HACCP Systems"],
      resources: [
        {
          title: "NAFDAC Official Regulatory Portal",
          url: "https://nafdac.gov.ng",
          cost: "free",
          type: "guide",
        },
        {
          title: "Nigerian Journal of Microbiology",
          url: "https://nsmjournal.org.ng/",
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
          id: "qq-6",
          label: "Target FMCG, beverage, or pharma SIWES placement",
          note: "Prioritize QA/QC labs over passive roles; ask to observe batch release and SOP audits.",
        },
        {
          id: "qq-7",
          label: "Keep a sanitized SIWES & SOP competency log",
          note: "Document test methods learned (e.g., microbial load, water testing) without leaking proprietary data.",
        },
      ],
      optionalBranches: [
        {
          id: "qq-b3",
          label: "Basic Statistical Quality Charts",
          note: "Track trend lines and control limits in Excel to add analytical value during audits.",
        },
      ],
      nigeriaRemoteNote:
        "Your ITF SIWES (typically 3–6 months) is the single highest-leverage entry door into Nigerian manufacturing QA/QC. Many full-time graduate hires convert directly from SIWES or NYSC PPAs.",
      marketHighlights: ["ITF SIWES Gateway", "Batch Documentation"],
      resources: [
        {
          title: "ITF SIWES Official Guidelines",
          url: "https://www.itf.gov.ng",
          cost: "free",
          type: "guide",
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
          id: "qq-8",
          label: "Build a test-methods & compliance CV summary",
          note: "List exact assays, GMP/HACCP frameworks, documentation tools, and plant internships.",
        },
        {
          id: "qq-9",
          label: "Apply to graduate QA/QC analyst & regulatory roles",
          note: "Explore FMCG, pharma manufacturers, water/beverage plants, and NAFDAC regulatory tracks.",
        },
      ],
      optionalBranches: [
        {
          id: "qq-b4",
          label: "Regulatory Affairs Pivot",
          note: "Experienced QA staff can move into remote/hybrid dossier writing and regulatory submissions.",
        },
      ],
      nigeriaRemoteNote:
        "Entry roles are local and hands-on, while long-term QA leadership, ISO auditing, and regulatory affairs open higher-paying multinational and regional roles.",
      marketHighlights: ["FMCG & Pharma", "Regulatory Growth"],
      resources: [
        {
          title: "NAFDAC GMP & Food Safety Docs",
          url: "https://nafdac.gov.ng",
          cost: "free",
          type: "guide",
        },
        {
          title: "Coursera Financial Aid (Quality & Safety)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
