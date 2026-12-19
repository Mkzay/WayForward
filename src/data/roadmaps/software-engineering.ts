import type { CareerRoadmap } from "../types";

export const softwareEngineering: CareerRoadmap = {
  id: "software-engineering",
  slug: "software-engineering",
  title: "Software Engineering",
  summary:
    "Build reliable web, backend, and full-stack software for Nigerian tech companies and global remote engineering teams.",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["tech-data", "systems-building"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "se-1",
          label: "Programming fundamentals & problem solving",
          note: "Build fluency in TypeScript/JavaScript or Python: functions, data structures, and debugging.",
        },
        {
          id: "se-2",
          label: "Web basics (HTML, CSS, HTTP & Git)",
          note: "Ship small static pages, inspect browser network requests, and commit cleanly with Git.",
        },
      ],
      optionalBranches: [
        {
          id: "se-b1",
          label: "Data Structures & Algorithms",
          note: "Start weekly easy/medium problem drills early to make technical screens effortless later.",
        },
      ],
      nigeriaRemoteNote:
        "Use your first two undergraduate years to build steady coding habits — consistency beats late-night cramming before SIWES or internships.",
      marketHighlights: ["Git & Web Basics", "5-Yr Early Start"],
      resources: [
        {
          title: "freeCodeCamp Full Curriculum",
          url: "https://www.freecodecamp.org/",
          cost: "free",
          type: "course",
        },
        {
          title: "MDN Web Docs",
          url: "https://developer.mozilla.org/",
          cost: "free",
          type: "guide",
        },
      ],
    },
    {
      id: "late-undergrad",
      levelLabel: "300L–500L",
      title: "Core Skills",
      skills: [
        {
          id: "se-3",
          label: "Modern frontend or backend framework",
          note: "Go deep on one stack (e.g., React/Next.js + Node/TypeScript or Python/Django/FastAPI).",
        },
        {
          id: "se-4",
          label: "Relational databases, REST APIs & auth",
          note: "Design normalized schemas, safe input validation, pagination, and basic authentication.",
        },
        {
          id: "se-5",
          label: "Automated testing & clean error handling",
          note: "Write unit/integration tests and return clear, debuggable errors instead of failing silently.",
        },
      ],
      optionalBranches: [
        {
          id: "se-b2",
          label: "Open-Source PRs",
          note: "Practice code review, concise PR descriptions, and reading unfamiliar codebases.",
        },
        {
          id: "se-b3",
          label: "Deployment & CI Basics",
          note: "Automate linting, tests, and static/preview deploys on every pull request.",
        },
      ],
      nigeriaRemoteNote:
        "Strong engineering fundamentals and deployed code beat certificate stacks. Nigerian fintechs and remote startups value developers who read docs well and ship tested PRs.",
      marketHighlights: ["Full-Stack Depth", "Tested Shipped Code"],
      resources: [
        {
          title: "roadmap.sh Developer Roadmaps",
          url: "https://roadmap.sh/",
          cost: "free",
          type: "guide",
        },
        {
          title: "MDN Web Docs Learning Area",
          url: "https://developer.mozilla.org/",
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
          id: "se-6",
          label: "Ship 2 deployed full-stack apps solving real problems",
          note: "Include clear READMEs, architecture notes, live URLs, and automated test suites.",
        },
        {
          id: "se-7",
          label: "Complete software engineering SIWES or internship",
          note: "Learn ticket scoping, code reviews, staging/prod workflows, and clear async updates.",
        },
      ],
      optionalBranches: [
        {
          id: "se-b4",
          label: "NSE / COREN Optional Track",
          note: "Formal Registered Engineer (Engr.) status requires NYSC + 4 yrs supervised practice via COREN/NSE.",
        },
      ],
      nigeriaRemoteNote:
        "Most Nigerian software roles do not require COREN registration, though joining NSE as a Graduate Member (GMNSE) after NYSC remains valuable if you work in energy, telecom, or infrastructure.",
      marketHighlights: ["ITF SIWES (6 mos)", "2 Live Deployments"],
      resources: [
        {
          title: "ITF SIWES Official Guidelines",
          url: "https://www.itf.gov.ng",
          cost: "free",
          type: "guide",
        },
        {
          title: "NSE Official Website",
          url: "https://www.nse.org.ng",
          cost: "free",
          type: "community",
        },
      ],
    },
    {
      id: "fresh-grad",
      levelLabel: "Fresh Grad",
      title: "Market Entry",
      skills: [
        {
          id: "se-8",
          label: "Prepare system-design basics & live coding practice",
          note: "Communicate trade-offs, edge cases, and debugging steps calmly while coding live.",
        },
        {
          id: "se-9",
          label: "Apply to Nigerian engineering teams & remote roles",
          note: "Pair cold outreach with concise demos of production issues you solved.",
        },
      ],
      optionalBranches: [
        {
          id: "se-b5",
          label: "COREN Engineering Track",
          note: "Keep supervised engineering logs if targeting formal Engr. registration after 4 years.",
        },
      ],
      nigeriaRemoteNote:
        "Start locally at Lagos fintech/product teams or remote junior contracts; strong async writing and reliable delivery unlock global remote engineering teams.",
      marketHighlights: ["Lagos Product Teams", "Global Remote SWE"],
      resources: [
        {
          title: "COREN Official Portal",
          url: "https://coren.gov.ng",
          cost: "free",
          type: "guide",
        },
        {
          title: "freeCodeCamp Interview Prep",
          url: "https://www.freecodecamp.org/",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
