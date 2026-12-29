export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "bi-visualization",
    title: "BI & Data Visualization",
    subtitle: "Executive reporting, KPI design, and interactive storytelling",
    skills: [
      "Power BI",
      "Tableau",
      "DAX",
      "Microsoft Excel",
      "Data Modeling",
      "Dashboard Design",
      "KPI Reporting",
    ],
  },
  {
    id: "data-analytics",
    title: "Data Science & Analytics",
    subtitle: "Cleaning, exploration, statistical rigor, and forecasting",
    skills: [
      "SQL",
      "Python",
      "Pandas & NumPy",
      "Exploratory Data Analysis",
      "Statistical Analytics",
      "Predictive Modeling",
      "Business Analysis",
      "Big Data Concepts",
    ],
  },
  {
    id: "engineering-cloud",
    title: "Software & Cloud",
    subtitle: "Production application engineering and cloud foundations",
    skills: [
      "AWS Cloud Practitioner",
      "Flutter & Dart",
      "TypeScript & Next.js",
      "Git & GitHub",
      "Software Testing & QA",
      "REST APIs",
      "Modern Databases",
    ],
  },
];
