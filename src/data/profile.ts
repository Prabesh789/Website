export interface SocialLink {
  label: "GitHub" | "LinkedIn" | "Email";
  href: string;
  handle: string;
}

export interface HeroMetric {
  label: string;
  value: string;
  detail: string;
}

export const profile = {
  name: "Prabesh Rai",
  brandMark: "< Prabesh />",
  role: "Business & Data Analyst",
  secondaryRole: "Software Engineering & BI",
  educationTagline:
    "Post-Graduate Diploma in Business Analytics · Lambton College, Ottawa (2024–2025)",
  location: "Ottawa, Ontario, Canada",
  email: "raiprabesh775@gmail.com",
  availability: "Open to Business & Data Analytics opportunities",
  avatar: "/images/prabesh.jpg",
  heroSummary:
    "Business Analytics graduate specializing in data modeling, BI dashboards, and predictive analytics — backed by a Computer Science & Software Engineering degree and production mobile engineering experience.",
  aboutParagraphs: [
    "I’m Prabesh Rai, a Business Analytics graduate from Lambton College in Ottawa (3.62 GPA, Dean’s List). I specialize in translating complex, multi-source datasets into clear executive dashboards and predictive insights that drive measurable business outcomes.",
    "I also hold a First Class BSc in Computer Science & Software Engineering from the University of Bedfordshire. Having shipped production mobile banking features (Fonepay) in Flutter & Dart, I bring an engineering mindset to data pipelines, SQL modeling, Python analytics, and BI reporting.",
  ],
  lately:
    "Right now, I’m focused on Business & Data Analytics roles where I can combine SQL, Python, Power BI, Tableau, and AWS cloud fundamentals to support strategic decision-making — while continuing to explore modern web engineering and applied AI/ML.",
  heroMetrics: [
    {
      value: "3.62 GPA",
      label: "Dean’s List",
      detail: "Lambton College · Business Analytics",
    },
    {
      value: "AWS CCP",
      label: "Cloud Certified",
      detail: "Amazon Web Services · Jan 2025",
    },
    {
      value: "+40% / +15%",
      label: "Engineering Impact",
      detail: "App speed & user retention at Fonepay",
    },
  ] satisfies HeroMetric[],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Prabesh789",
      handle: "@Prabesh789",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/prabeshrai/",
      handle: "in/prabeshrai",
    },
    {
      label: "Email",
      href: "mailto:raiprabesh775@gmail.com",
      handle: "raiprabesh775@gmail.com",
    },
  ] satisfies SocialLink[],
} as const;
