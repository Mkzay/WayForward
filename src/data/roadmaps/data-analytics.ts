import type { CareerRoadmap } from "../types";

export const dataAnalytics: CareerRoadmap = {
  id: "data-analytics",
  slug: "data-analytics",
  title: "Data Analytics & BI",
  summary:
    "Turn messy operational, health, HR, or business datasets into clear dashboards and decisions using Excel, SQL, Power BI, and Python.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["tech-data", "business-ops"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "da-1",
          label: "Spreadsheet modeling (Excel / Google Sheets)",
          note: "Master lookups, pivot tables, conditional logic, and clean data formatting.",
        },
        {
          id: "da-2",
          label: "Descriptive statistics & clear chart choices",
          note: "Know when to use mean vs. median, distributions, trends, and honest visual scales.",
        },
      ],
      optionalBranches: [
        {
          id: "da-b1",
          label: "Domain Context Advantage",
          note: "Practice on datasets tied to your degree (health, lab QC, HR attrition, or logistics).",
        },
      ],
      nigeriaRemoteNote:
        "Excel fluency plus clear storytelling gets you useful fast at Nigerian companies — and lays the groundwork for SQL/BI roles remotely.",
      marketHighlights: ["Cross-Degree Fit", "Fast Entry Skill"],
      resources: [
        {
          title: "Kaggle Learn Micro-Courses",
          url: "https://www.kaggle.com/learn",
          cost: "free",
          type: "course",
        },
        {
          title: "Microsoft Learn Training Hub",
          url: "https://learn.microsoft.com/training/",
          cost: "free",
          type: "course",
        },
      ],
    },
    {
      id: "late-undergrad",
      levelLabel: "300L–400L/500L",
      title: "Core Skills",
      skills: [
        {
          id: "da-3",
          label: "SQL querying (joins, CTEs, aggregations)",
          note: "Write readable queries to clean, combine, and summarize relational business tables.",
        },
        {
          id: "da-4",
          label: "BI dashboards (Power BI / Looker Studio)",
          note: "Build executive-ready dashboards answering one clear business question per screen.",
        },
        {
          id: "da-5",
          label: "Python pandas basics for data cleaning",
          note: "Automate repetitive spreadsheet cleanup, missing-value handling, and exploratory analysis.",
        },
      ],
      optionalBranches: [
        {
          id: "da-b2",
          label: "People Analytics Track",
          note: "Analyze hiring funnel speed, employee retention, and engagement surveys.",
        },
        {
          id: "da-b3",
          label: "Health & Lab Analytics",
          note: "Model lab throughput, quality trends, or public-health survey data.",
        },
      ],
      nigeriaRemoteNote:
        "Nigerian fintechs, telcos, logistics firms, and remote startups hire junior analysts who can query SQL cleanly and present crisp recommendations without jargon.",
      marketHighlights: ["SQL + Power BI", "Fintech & Health"],
      resources: [
        {
          title: "Microsoft Learn Data Analyst Path",
          url: "https://learn.microsoft.com/training/browse/?products=power-bi&roles=data-analyst",
          cost: "free",
          type: "course",
        },
        {
          title: "roadmap.sh Data Analyst Guide",
          url: "https://roadmap.sh/",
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
          id: "da-6",
          label: "Ship 2 end-to-end public portfolio case studies",
          note: "Show raw messy data → SQL/Python cleaning → interactive dashboard → 3 business recommendations.",
        },
        {
          id: "da-7",
          label: "Automate one real report at SIWES or NYSC PPA",
          note: "Replace a manual weekly spreadsheet with a reusable dashboard and record hours saved.",
        },
      ],
      optionalBranches: [
        {
          id: "da-b4",
          label: "GitHub Portfolio README",
          note: "Write concise problem statements, screenshots, and findings so recruiters skim in 60 seconds.",
        },
      ],
      nigeriaRemoteNote:
        "Both Nigerian and remote employers test take-home SQL/Excel case studies — documented real-world impact beats passive certificates every time.",
      marketHighlights: ["2 Case Studies", "NYSC Automation Proof"],
      resources: [
        {
          title: "Kaggle Learn SQL & Pandas",
          url: "https://www.kaggle.com/learn",
          cost: "free",
          type: "course",
        },
        {
          title: "ITF SIWES Official Guidelines",
          url: "https://www.itf.gov.ng",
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
          id: "da-8",
          label: "Practice timed SQL & business-case interviews",
          note: "Explain trade-offs, data caveats, and recommended next actions clearly out loud.",
        },
        {
          id: "da-9",
          label: "Apply to local analyst & remote contract roles",
          note: "Target titles: Data Analyst, BI Analyst, Operations Analyst, People Analyst, Junior Insights.",
        },
      ],
      optionalBranches: [
        {
          id: "da-b5",
          label: "Analytics Engineering Path",
          note: "Grow toward dbt, cloud warehouses, and data pipelines after landing your first analyst role.",
        },
      ],
      nigeriaRemoteNote:
        "Pairing quantitative analysis with domain context from your degree makes you sharper than generic bootcamp graduates in health, operations, and HR analytics niches.",
      marketHighlights: ["Lagos Tech & Banks", "Global Remote Contracts"],
      resources: [
        {
          title: "Coursera Financial Aid (Data Analytics)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
        {
          title: "freeCodeCamp Data Analysis Track",
          url: "https://www.freecodecamp.org/",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
