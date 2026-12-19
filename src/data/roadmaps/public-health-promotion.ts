import type { CareerRoadmap } from "../types";

export const publicHealthPromotion: CareerRoadmap = {
  id: "public-health-promotion",
  slug: "public-health-promotion",
  title: "Public Health & Health Promotion",
  summary:
    "Plan community health campaigns, disease-prevention programs, and monitoring & evaluation (M&E) across NGOs, health agencies, and global health teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["health-wellness", "people-org"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "php-1",
          label: "Epidemiology & determinants of health basics",
          note: "Understand incidence, prevalence, risk factors, and social/economic drivers of health.",
        },
        {
          id: "php-2",
          label: "Community health & behavior-change models",
          note: "Learn how education, trust, and access shape vaccination, hygiene, and prevention uptake.",
        },
      ],
      optionalBranches: [
        {
          id: "php-b1",
          label: "Science Literature Reading",
          note: "Practice summarizing WHO briefs and peer-reviewed findings in plain 1-page memos.",
        },
      ],
      nigeriaRemoteNote:
        "NGOs and health agencies look for candidates across health, science, and social disciplines who grasp community trust, data accuracy, and prevention programs.",
      marketHighlights: ["WHO Briefs", "Prevention Basics"],
      resources: [
        {
          title: "OpenWHO Free Public Health Courses",
          url: "https://openwho.org",
          cost: "free",
          type: "course",
        },
        {
          title: "WHO Academy Learning Hub",
          url: "https://whoacademy.org",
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
          id: "php-3",
          label: "Monitoring & Evaluation (M&E) indicators",
          note: "Define inputs, outputs, outcomes, and simple logical frameworks for health programs.",
        },
        {
          id: "php-4",
          label: "Survey data entry & spreadsheet analysis",
          note: "Clean field-survey data and produce summary charts in Excel or Google Sheets.",
        },
        {
          id: "php-5",
          label: "Health campaign communication & reporting",
          note: "Draft crisp outreach decks, awareness posters, and donor-friendly activity reports.",
        },
      ],
      optionalBranches: [
        {
          id: "php-b2",
          label: "Microbiology Lab Surveillance",
          note: "Pair infectious-disease knowledge with outbreak reporting protocols.",
        },
        {
          id: "php-b3",
          label: "M&E Data Basics",
          note: "Add introductory SQL or data visualization to stand out for analyst-leaning NGO roles.",
        },
      ],
      nigeriaRemoteNote:
        "Public health roles in Nigeria strongly reward clean reporting, M&E rigor, and field coordination — even junior remote research assistant roles test spreadsheet accuracy.",
      marketHighlights: ["NGO M&E", "Donor Reporting"],
      resources: [
        {
          title: "Microsoft Learn Data Fundamentals",
          url: "https://learn.microsoft.com/training/",
          cost: "free",
          type: "course",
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
          id: "php-6",
          label: "Deliver a documented community outreach project",
          note: "Run a hygiene, malaria, or wellness sensitization drive and publish a 2-page impact report.",
        },
        {
          id: "php-7",
          label: "Earn 2–3 verified OpenWHO completion certificates",
          note: "Target relevant topics like outbreak response, infection prevention, or health promotion.",
        },
      ],
      optionalBranches: [
        {
          id: "php-b4",
          label: "NYSC Health CDS Track",
          note: "Use weekly CDS time to coordinate real community clinics, schools, or awareness drives.",
        },
      ],
      nigeriaRemoteNote:
        "SIWES at a state ministry/hospital lab or an NYSC PPA inside an NGO gives you tangible field metrics and a supervisor reference for entry-level fellowships.",
      marketHighlights: ["Field Metrics", "OpenWHO Certificates"],
      resources: [
        {
          title: "OpenWHO Certificate Courses",
          url: "https://openwho.org",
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
          id: "php-8",
          label: "Compile an NGO-ready CV & 2-page impact brief",
          note: "Lead with beneficiary counts, data accuracy, reporting tools, and stakeholder coordination.",
        },
        {
          id: "php-9",
          label: "Target entry Program Officer, M&E & MPH paths",
          note: "Apply to local/international NGOs, state health agencies, and scholarship-backed MPH programs.",
        },
      ],
      optionalBranches: [
        {
          id: "php-b5",
          label: "Remote Research Support",
          note: "Look for part-time literature review, survey coding, and health-data coordination contracts.",
        },
      ],
      nigeriaRemoteNote:
        "Abuja and Lagos host major public-health NGOs and consulting units; pairing M&E spreadsheets with clear writing opens remote global health research support roles.",
      marketHighlights: ["NGOs & Ministries", "Remote Research"],
      resources: [
        {
          title: "Coursera Financial Aid (Public Health)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
        {
          title: "Nigerian Society for Microbiology",
          url: "https://nsm.ng/",
          cost: "free",
          type: "community",
        },
      ],
    },
  ],
};
