import type { CareerRoadmap } from "../types";

export const sportsCoachingConditioning: CareerRoadmap = {
  id: "sports-coaching-conditioning",
  slug: "sports-coaching-conditioning",
  title: "Strength, Conditioning & Sports Coaching",
  summary:
    "Non-clinical athletic performance, injury prevention, and fitness coaching for Nigerian academies, gyms, and remote clients. (Does not grant MRTB clinical physiotherapy licensure.)",
  marketTags: ["nigeria_local", "remote_ready"],
  interestTags: ["health-wellness", "people-org"],
  stages: [
    {
      id: "early-undergrad",
      levelLabel: "100L–200L",
      title: "Foundations",
      skills: [
        {
          id: "scc-1",
          label: "Musculoskeletal anatomy & biomechanics",
          note: "Connect joint levers, planes of motion, and core muscle groups to real training drills.",
        },
        {
          id: "scc-2",
          label: "Exercise physiology & energy systems",
          note: "Understand aerobic vs. anaerobic conditioning, recovery, and training load basics.",
        },
      ],
      optionalBranches: [
        {
          id: "scc-b1",
          label: "Anatomy Flashcards",
          note: "Drill major muscle origins and insertions during lab sessions to speed up coaching cues.",
        },
      ],
      nigeriaRemoteNote:
        "Use campus sports facilities and UNILAG coursework to log movement observations early. Stay strictly within non-clinical fitness and coaching scope (clinical rehab requires MRTB B.MR/B.PT licensure).",
      marketHighlights: ["Campus Athletics", "Exercise Science Base"],
      resources: [
        {
          title: "OpenStax Anatomy & Physiology 2e",
          url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction",
          cost: "free",
          type: "guide",
        },
        {
          title: "Physiopedia Anatomy Hub",
          url: "https://www.physio-pedia.com/Category:Anatomy",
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
          id: "scc-3",
          label: "Movement screening & warm-up design",
          note: "Run structured mobility checks and dynamic warm-ups before high-intensity sessions.",
        },
        {
          id: "scc-4",
          label: "Progressive strength & conditioning programming",
          note: "Write 6-week training blocks with clear volume, intensity, and deload progressions.",
        },
        {
          id: "scc-5",
          label: "Sports injury prevention & referral awareness",
          note: "Recognize red flags and refer acute injuries to licensed MRTB physiotherapists or physicians.",
        },
      ],
      optionalBranches: [
        {
          id: "scc-b2",
          label: "Youth Academy Coaching",
          note: "Adapt drills for agility, coordination, and fun across U-15/U-19 football and track squads.",
        },
        {
          id: "scc-b3",
          label: "Online Form Check Workflow",
          note: "Learn how to critique squat, hinge, and sprint videos clearly for remote clients.",
        },
      ],
      nigeriaRemoteNote:
        "Lagos gyms, football academies, and corporate running clubs hire practical coaches who can run safe group sessions. Remote clients pay for clear weekly programs and video form feedback.",
      marketHighlights: ["Lagos Gyms & Academies", "Remote Coaching"],
      resources: [
        {
          title: "Physiopedia Knowledge Base",
          url: "https://www.physio-pedia.com",
          cost: "free",
          type: "guide",
        },
        {
          title: "MRTB Regulatory Scope Guide",
          url: "https://mrtb.gov.ng",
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
          id: "scc-6",
          label: "Complete First Aid, CPR & AED certification",
          note: "Verified emergency readiness makes you far safer and more hireable on pitches and in gyms.",
        },
        {
          id: "scc-7",
          label: "Document 5 anonymized athlete/client case logs",
          note: "Track baseline metrics, 8-week training blocks, attendance, and measured outcomes.",
        },
      ],
      optionalBranches: [
        {
          id: "scc-b4",
          label: "NYSC Fitness CDS Project",
          note: "Lead a weekly community fitness/health workshop to build leadership proof and local network.",
        },
      ],
      nigeriaRemoteNote:
        "Pair Teaching Practice or NYSC PPA with documented coaching hours at a local school team, club, or community fitness group so employers see real applied results.",
      marketHighlights: ["CPR / First Aid", "NYSC CDS Leadership"],
      resources: [
        {
          title: "Nigerian Red Cross First Aid & CPR",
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
          id: "scc-8",
          label: "Pitch local academies, gyms & corporate clubs",
          note: "Bring a crisp 1-page sample 8-week conditioning plan and your Red Cross certification.",
        },
        {
          id: "scc-9",
          label: "Publish a remote coaching offer & portfolio",
          note: "Showcase 2–3 transformed case logs, coaching philosophy, and clear weekly check-in process.",
        },
      ],
      optionalBranches: [
        {
          id: "scc-b5",
          label: "B.PT / M.Sc. Conversion Note",
          note: "Only pursue licensed clinical physiotherapy via an accredited MRTB B.MR/B.PT degree pathway.",
        },
      ],
      nigeriaRemoteNote:
        "Combine in-person sessions in Lagos/Abuja with scalable remote conditioning packages for busy professionals locally and in the diaspora.",
      marketHighlights: ["Hybrid Income Model", "Diaspora Remote Clients"],
      resources: [
        {
          title: "WHO Academy Free Learning",
          url: "https://whoacademy.org",
          cost: "free",
          type: "course",
        },
        {
          title: "Coursera Financial Aid (Applied Sports Science)",
          url: "https://www.coursera.org/financial-aid",
          cost: "free",
          type: "course",
        },
      ],
    },
  ],
};
