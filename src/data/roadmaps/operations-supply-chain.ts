import type { CareerRoadmap } from "../types";

export const operationsSupplyChain: CareerRoadmap = {
  id: "operations-supply-chain",
  slug: "operations-supply-chain",
  title: "Operations & Supply Chain Optimization",
  summary:
    "Improve inventory planning, logistics routing, process throughput, and cost efficiency across FMCG, e-commerce, manufacturing, and energy teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["business-ops", "systems-building"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "osc-1",
          label: "Process mapping & bottleneck analysis",
          note: "Diagram end-to-end workflows, handoff delays, and cycle-time waste clearly.",
        },
        {
          id: "osc-2",
          label: "Operations spreadsheets & inventory math",
          note: "Model lead times, reorder points, safety stock, and unit costs in Excel or Sheets.",
        },
      ],
      optionalBranches: [
        {
          id: "osc-b1",
          label: "Lean & Continuous Improvement",
          note: "Spot everyday queue, dispatch, and campus-logistics bottlenecks as mini case studies.",
        },
      ],
      nigeriaRemoteNote:
        "Nigeria's FMCG, e-commerce, and logistics sectors depend heavily on ops thinkers who can lower fuel, stockout, and fulfillment costs using structured math.",
      marketHighlights: ["FMCG & Logistics", "Cost Modeling"],
      resources: [
        {
          title: "MIT OCW Operations Management",
          url: "https://ocw.mit.edu/courses/15-760a-operations-management-spring-2002/",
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
      levelLabel: "300L–500L",
      title: "Core Skills",
      skills: [
        {
          id: "osc-3",
          label: "Demand forecasting & inventory planning",
          note: "Balance stockout risk against carrying cost using historical order patterns.",
        },
        {
          id: "osc-4",
          label: "Logistics, procurement & SLA management",
          note: "Compare vendor quotes, delivery SLAs, and transport trade-offs across Nigerian routes.",
        },
        {
          id: "osc-5",
          label: "SQL & KPI dashboarding for operations",
          note: "Track on-time delivery, defect rates, and fulfillment cost per order automatically.",
        },
      ],
      optionalBranches: [
        {
          id: "osc-b2",
          label: "Distribution Strategy",
          note: "Study hub-and-spoke vs. direct-to-retail models across Lagos and regional cities.",
        },
      ],
      nigeriaRemoteNote:
        "Adding SQL/BI dashboards on top of quantitative optimization unlocks both on-site plant/logistics roles and remote supply-chain analyst jobs.",
      marketHighlights: ["SLAs & Procurement", "Ops Dashboards"],
      resources: [
        {
          title: "MIT OCW Logistics & Supply Chain",
          url: "https://ocw.mit.edu/courses/esd-273j-logistics-and-supply-chain-management-fall-2009/",
          cost: "free",
          type: "course",
        },
        {
          title: "MIT OCW Supply Chain Planning",
          url: "https://ocw.mit.edu/courses/15-762j-supply-chain-planning-spring-2011/",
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
          id: "osc-6",
          label: "Complete SIWES in manufacturing, logistics, or ops",
          note: "Document one process you mapped, measured, and improved with before/after numbers.",
        },
        {
          id: "osc-7",
          label: "Prepare NSE Graduate Membership (GMNSE) path",
          note: "After NYSC, engineering grads can join NSE as Graduate Members with no prior post-grad experience.",
        },
      ],
      optionalBranches: [
        {
          id: "osc-b3",
          label: "COREN 4-Year Logbook Plan",
          note: "Work under a registered engineer and collect CPD points if pursuing formal Engr. licensure.",
        },
      ],
      nigeriaRemoteNote:
        "COREN registration requires an accredited degree, NYSC discharge/exemption, 4 years supervised experience, and minimum 10 CPD points — plan mentorship early if you want the Engr. seal.",
      marketHighlights: ["NSE GMNSE Track", "Before/After Metrics"],
      resources: [
        {
          title: "NSE Official Website",
          url: "https://www.nse.org.ng",
          cost: "free",
          type: "community",
        },
        {
          title: "COREN Official Registration Guide",
          url: "https://coren.gov.ng",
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
          id: "osc-8",
          label: "Package 2 quantified ops-improvement case studies",
          note: "Highlight % waste reduced, cycle time saved, or cost variance improved.",
        },
        {
          id: "osc-9",
          label: "Apply to graduate Ops, Supply Chain & BizOps roles",
          note: "Explore FMCG multinationals, logistics startups, e-commerce ops, and remote BizOps teams.",
        },
      ],
      optionalBranches: [
        {
          id: "osc-b4",
          label: "Remote Business Operations",
          note: "Transition process-mapping + dashboards into remote startup Strategy & Operations roles.",
        },
      ],
      nigeriaRemoteNote:
        "Nigerian manufacturing and e-commerce hubs hire continuously for sharp ops associates; remote global roles frequently title this Business Operations or Planning Analyst.",
      marketHighlights: ["Lagos Ops Hubs", "Remote BizOps"],
      resources: [
        {
          title: "Kaggle Learn Data Tools",
          url: "https://www.kaggle.com/learn",
          cost: "free",
          type: "course",
        },
        {
          title: "Coursera Financial Aid (Supply Chain)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
