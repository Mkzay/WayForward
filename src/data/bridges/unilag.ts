import type { CourseCareerBridge } from "../types";

export const BRIDGES: CourseCareerBridge[] = [
  // --- Human Kinetics & Health Education (4 bridges) ---
  {
    courseId: "unilag-human-kinetics",
    roadmapId: "sports-coaching-conditioning",
    displayOrder: 1,
    degreeAngle:
      "Your B.Sc. Ed. grounds you in exercise physiology, biomechanics, and pedagogy for coaching and fitness. Important MRTB boundary: Human Kinetics does not qualify you for licensed clinical physiotherapy in Nigeria (which requires an MRTB-accredited B.MR/B.PT degree and internship).",
    matchInterests: ["health-wellness", "people-org"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-human-kinetics",
    roadmapId: "corporate-wellness-health-ed",
    displayOrder: 2,
    degreeAngle:
      "Combine your health education training with program planning to run employee wellness workshops, preventive screenings coordination, and workplace fitness initiatives for Nigerian HMOs, banks, and remote teams.",
    matchInterests: ["health-wellness", "people-org", "business-ops"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-human-kinetics",
    roadmapId: "public-health-promotion",
    displayOrder: 3,
    degreeAngle:
      "Your health education curriculum maps directly to behavioral health campaigns, community sensitization, and NGO field programming — especially strong when paired with NYSC health CDS projects and OpenWHO credentials.",
    matchInterests: ["health-wellness", "people-org"],
    recommendedStartStage: "siwes-nysc",
  },
  {
    courseId: "unilag-human-kinetics",
    roadmapId: "health-content-marketing",
    displayOrder: 4,
    degreeAngle:
      "Turn complex fitness, nutrition, and preventive-health concepts into clear, credible articles and campaigns for Nigerian health-tech startups, gyms, and global wellness brands.",
    matchInterests: ["health-wellness", "media-story"],
    recommendedStartStage: "early-undergrad",
  },

  // --- Microbiology (4 bridges) ---
  {
    courseId: "unilag-microbiology",
    roadmapId: "qa-qc-food-pharma",
    displayOrder: 1,
    degreeAngle:
      "Your lab culturing, aseptic technique, and microscopy coursework directly feed Nigerian FMCG and pharmaceutical plants operating under NAFDAC Good Manufacturing Practice (GMP) and HACCP food-safety systems.",
    matchInterests: ["health-wellness", "systems-building"],
    recommendedStartStage: "siwes-nysc",
  },
  {
    courseId: "unilag-microbiology",
    roadmapId: "public-health-promotion",
    displayOrder: 2,
    degreeAngle:
      "Understanding infectious agents, hygiene, and outbreak pathways gives you a strong foundation for NGO disease-prevention programs, surveillance support, and postgraduate MPH tracks.",
    matchInterests: ["health-wellness", "people-org"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-microbiology",
    roadmapId: "data-analytics",
    displayOrder: 3,
    degreeAngle:
      "Lab controls, experimental design, and statistical reporting translate smoothly into health, biotech, and business data analytics once you add SQL, Excel/Power BI, and Python.",
    matchInterests: ["tech-data", "business-ops"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-microbiology",
    roadmapId: "health-content-marketing",
    displayOrder: 4,
    degreeAngle:
      "Your ability to read primary scientific literature helps you write accurate health, pharma, and science content that non-specialist audiences and remote health startups trust.",
    matchInterests: ["health-wellness", "media-story"],
    recommendedStartStage: "early-undergrad",
  },

  // --- Systems Engineering (4 bridges) ---
  {
    courseId: "unilag-systems-engineering",
    roadmapId: "software-engineering",
    displayOrder: 1,
    degreeAngle:
      "Your 5-year Systems Engineering degree builds strong algorithmic thinking, modeling, and programming fundamentals. Note: if pursuing formal Registered Engineer status later, plan for NYSC + 4 years supervised experience via NSE/COREN.",
    matchInterests: ["tech-data", "systems-building"],
    recommendedStartStage: "early-undergrad",
  },
  {
    courseId: "unilag-systems-engineering",
    roadmapId: "data-analytics",
    displayOrder: 2,
    degreeAngle:
      "Operations research, probability, and simulation courses give you a head start in analytics and BI roles across Nigerian fintech, logistics, energy, and remote global teams.",
    matchInterests: ["tech-data", "business-ops"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-systems-engineering",
    roadmapId: "operations-supply-chain",
    displayOrder: 3,
    degreeAngle:
      "Systems optimization maps straight to inventory planning, logistics routing, and manufacturing efficiency. You can optionally pursue NSE Graduate Membership (GMNSE) after NYSC toward full COREN registration.",
    matchInterests: ["business-ops", "systems-building"],
    recommendedStartStage: "siwes-nysc",
  },
  {
    courseId: "unilag-systems-engineering",
    roadmapId: "technical-product-management",
    displayOrder: 4,
    degreeAngle:
      "Balancing trade-offs across technical and human subsystems makes Systems Engineering graduates natural fits for technical product management once paired with user discovery and shipping proof.",
    matchInterests: ["systems-building", "business-ops", "tech-data"],
    recommendedStartStage: "late-undergrad",
  },

  // --- IRPM / Employment Relations & HRM (4 bridges) ---
  {
    courseId: "unilag-irpm",
    roadmapId: "people-ops-hr-generalist",
    displayOrder: 1,
    degreeAngle:
      "Your B.Sc. in Employment Relations & HRM (IRPM) aligns directly with People Ops in Nigeria and abroad — and qualifies you to register as a CIPM Student Member and apply for transcript-evaluated exemptions (typically up to Intermediate II).",
    matchInterests: ["people-org", "business-ops"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-irpm",
    roadmapId: "talent-acquisition-recruiting",
    displayOrder: 2,
    degreeAngle:
      "Interviewing, labor standards, and workforce planning carry straight into remote-friendly sourcing and technical recruiting for African and global startups.",
    matchInterests: ["people-org", "media-story"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-irpm",
    roadmapId: "data-analytics",
    displayOrder: 3,
    degreeAngle:
      "Pair your understanding of turnover, engagement, and compensation with Excel, SQL, and dashboards to specialize in high-leverage People Analytics.",
    matchInterests: ["tech-data", "people-org", "business-ops"],
    recommendedStartStage: "siwes-nysc",
  },
  {
    courseId: "unilag-irpm",
    roadmapId: "technical-product-management",
    displayOrder: 4,
    degreeAngle:
      "Stakeholder mediation, policy coordination, and cross-team alignment translate well into internal-tools Product Management and Program/Product Operations after building product-delivery artifacts.",
    matchInterests: ["people-org", "business-ops"],
    recommendedStartStage: "siwes-nysc",
  },

  // --- Mass Communication (4 bridges) ---
  {
    courseId: "unilag-mass-comm",
    roadmapId: "ux-writing-content-design",
    displayOrder: 1,
    degreeAngle:
      "Editorial clarity, audience empathy, and concise writing translate naturally into product microcopy, onboarding flows, and content design for Nigerian fintech and global SaaS teams.",
    matchInterests: ["media-story", "tech-data"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-mass-comm",
    roadmapId: "digital-performance-marketing",
    displayOrder: 2,
    degreeAngle:
      "Your persuasion and campaign-planning training pairs cleanly with free Google/HubSpot analytics and paid-media tools. If working in Nigerian advertising agencies, note ARCON's Student and Associate (ARPA) pathways.",
    matchInterests: ["media-story", "business-ops", "tech-data"],
    recommendedStartStage: "late-undergrad",
  },
  {
    courseId: "unilag-mass-comm",
    roadmapId: "pr-brand-strategy",
    displayOrder: 3,
    degreeAngle:
      "Direct alignment with corporate communications, crisis messaging, and agency PR. In Nigeria, NIPR is the statutory PR regulatory body, and ARCON governs advertising compliance for integrated brand campaigns.",
    matchInterests: ["media-story", "people-org"],
    recommendedStartStage: "siwes-nysc",
  },
  {
    courseId: "unilag-mass-comm",
    roadmapId: "product-marketing-growth",
    displayOrder: 4,
    degreeAngle:
      "Storytelling plus audience research powers SaaS positioning, launch messaging, and customer case studies — one of the most remote-friendly bridges from Mass Communication into tech.",
    matchInterests: ["media-story", "business-ops"],
    recommendedStartStage: "late-undergrad",
  },
];
