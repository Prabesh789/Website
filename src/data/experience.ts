export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  highlight?: string;
  description: string;
  bullets: string[];
}

export interface CredentialEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  kind: "Certification" | "Hackathon" | "Volunteering";
  detail: string;
}

export const experienceEntries: TimelineEntry[] = [
  {
    id: "nobel-navigators",
    title: "Leadership Intern",
    organization: "Nobel Navigators",
    period: "Apr 2023 – Jun 2023",
    location: "Remote",
    description:
      "Completed an intensive 3-stage leadership and cross-cultural communication program focused on team facilitation and problem solving.",
    bullets: [
      "Led collaborative peer initiatives across international cohorts.",
      "Participated in structured leadership simulations and stakeholder presentations.",
    ],
  },
  {
    id: "yellow-nepal",
    title: "Software Engineer Intern & Jr. Frontend Mobile App Developer",
    organization: "Yellow Nepal (Fawesome Apps)",
    period: "Apr 2021 – Aug 2022",
    location: "Kathmandu, Nepal",
    highlight: "+40% Performance · +15% Retention",
    description:
      "Engineered core customer-facing experiences for the Fonepay mobile banking platform with real-time QR payment workflows.",
    bullets: [
      "Built and maintained QR payment flows and banking UI modules in Flutter & Dart.",
      "Optimized rendering and state handling to improve application performance by 40%.",
      "Streamlined user onboarding and transaction usability, boosting user retention by 15%.",
    ],
  },
];

export const educationEntries: TimelineEntry[] = [
  {
    id: "lambton-college",
    title: "Post-Graduate Diploma — Business Analytics",
    organization: "Lambton College",
    period: "Jan 2024 – Aug 2025",
    location: "Ottawa, ON, Canada",
    highlight: "GPA: 3.62 · Dean’s List",
    description:
      "Applied graduate program bridging enterprise business analysis, statistical modeling, and modern BI ecosystems.",
    bullets: [
      "Coursework: Business Analysis, BI Tools, Software Testing, SQL, Data Visualization, Big Data & Statistical Analytics.",
    ],
  },
  {
    id: "bedfordshire",
    title: "BSc (Hons) — Computer Science & Software Engineering",
    organization: "University of Bedfordshire",
    period: "Jan 2019 – Feb 2022",
    location: "Luton, UK",
    highlight: "First Class Honours",
    description:
      "Foundational computer science and engineering degree culminating in an applied mobile e-tourism research thesis.",
    bullets: [
      "Coursework: Artificial Intelligence, Object-Oriented Programming, System Development & Modern Databases.",
    ],
  },
];

export const credentials: CredentialEntry[] = [
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Issued Jan 2025",
    kind: "Certification",
    detail:
      "Validated foundational knowledge of AWS cloud architecture, security, pricing, and core analytics/compute services.",
  },
  {
    id: "ba-blitz-2025",
    title: "BA Blitz 2025 Hackathon (ABLE Autism Challenge)",
    issuer: "Business Analysis Hackathon",
    date: "2025",
    kind: "Hackathon",
    detail:
      "Collaborated on requirements elicitation, process modeling, and data-backed solution design for community impact.",
  },
  {
    id: "cvitp-2025",
    title: "Community Volunteer Income Tax Program (CVITP)",
    issuer: "Tungasuvvingat Inuit (TI)",
    date: "Mar – Apr 2025",
    kind: "Volunteering",
    detail:
      "Assisted Ottawa community members with accurate income tax preparation and financial benefit access.",
  },
];
