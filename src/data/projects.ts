export type ProjectCategory = "Data & BI" | "ML & EDA" | "Mobile & Research";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  impact: string;
  image: string;
  imageAlt: string;
  imagePresentation: "cover" | "contain" | "icon";
  tools: string[];
  links: {
    github?: string;
    dashboard?: string;
    thesisPaper?: string;
    googlePlay?: string;
  };
  embedUrl?: string;
  caseStudy: {
    problem: string;
    approach: string[];
    outcomes: string[];
  };
}

export const projects: ProjectItem[] = [
  {
    slug: "customer-churn-analysis",
    title: "Customer Churn Analysis",
    category: "Data & BI",
    summary:
      "End-to-end churn analytics pipeline and interactive Power BI dashboard combining SQL, Python, and DAX to pinpoint retention drivers across 6,418 customers.",
    impact: "27.0% Churn Rate Diagnosed",
    image: "/images/churn_analysis_summary.png",
    imageAlt:
      "Customer Churn Analysis Power BI executive summary dashboard showing 6,418 customers and 27.0% churn rate",
    imagePresentation: "contain",
    tools: ["SQL", "Python", "Power BI", "DAX", "Predictive Modeling"],
    links: {
      github: "https://github.com/Prabesh789/churn-prediction-analysis",
      dashboard:
        "https://app.powerbi.com/view?r=eyJrIjoiNzQ1Yjk1YmUtZTU4OC00OThjLWE2NjUtYjE0NDgyMDhjMzI2IiwidCI6ImI2NDE3Y2QwLTFmNzMtNDQ3MS05YTM5LTIwOTUzODIyYTM0YSIsImMiOjN9",
    },
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNzQ1Yjk1YmUtZTU4OC00OThjLWE2NjUtYjE0NDgyMDhjMzI2IiwidCI6ImI2NDE3Y2QwLTFmNzMtNDQ3MS05YTM5LTIwOTUzODIyYTM0YSIsImMiOjN9",
    caseStudy: {
      problem:
        "Subscription businesses lose significant recurring revenue when high-risk customer cohorts churn before retention teams can intervene. Leadership needed visibility into which demographics, contract types, and service bundles drove a 27.0% overall churn rate.",
      approach: [
        "Cleaned, joined, and transformed customer account and usage tables in SQL to create reliable analytical views.",
        "Trained a Python churn prediction workflow to score active subscribers by likelihood of attrition.",
        "Built a multi-page Power BI report (Summary, Churn Reason, Churn Prediction) with dynamic slicers by monthly charge range, marital status, tenure, and internet type.",
      ],
      outcomes: [
        "Quantified 1,732 churned accounts out of 6,418 total customers (27.0% churn) and surfaced month-to-month contracts (46.5% churn) as the highest-risk segment.",
        "Highlighted fiber optic users (41.1% churn) and competitor offers (761 cases) to inform targeted contract-conversion and service-quality interventions.",
      ],
    },
  },
  {
    slug: "global-tourism-dashboard",
    title: "Global Tourism Dashboard",
    category: "Data & BI",
    summary:
      "Interactive Power BI analytics suite benchmarking global tourism GDP share, aviation CO₂ emissions, employment, and inbound travel pre- and post-COVID-19.",
    impact: "Multi-Year Global Benchmark",
    image: "/images/tourism_dashboard.png",
    imageAlt:
      "Global Tourism Power BI dashboard displaying tourism GDP proportion, aviation CO2 emissions, and employment metrics",
    imagePresentation: "contain",
    tools: ["Power BI", "DAX", "Data Modeling", "Excel"],
    links: {
      github: "https://github.com/Prabesh789/Global-Tourism-Dashboard",
      dashboard:
        "https://app.powerbi.com/view?r=eyJrIjoiZTVjYzRmZDAtNGI4MS00YjU5LTg4YzctYTBkOGY3ZGNiZTM1IiwidCI6ImI2NDE3Y2QwLTFmNzMtNDQ3MS05YTM5LTIwOTUzODIyYTM0YSIsImMiOjN9",
    },
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZTVjYzRmZDAtNGI4MS00YjU5LTg4YzctYTBkOGY3ZGNiZTM1IiwidCI6ImI2NDE3Y2QwLTFmNzMtNDQ3MS05YTM5LTIwOTUzODIyYTM0YSIsImMiOjN9",
    caseStudy: {
      problem:
        "The COVID-19 pandemic reshaped international travel, hospitality employment, and aviation emissions unevenly across countries. Decision-makers needed a unified view comparing pre-pandemic baselines against recovery trends.",
      approach: [
        "Consolidated cross-country macroeconomic, tourism GDP, hospitality guest volume, and aviation emissions datasets.",
        "Modeled time-series relationships and DAX measures in Power BI to enable country and year-range cross-filtering.",
        "Designed an executive layout pairing KPI scorecards (international vs. domestic aviation CO₂) with trend lines and distribution treemaps.",
      ],
      outcomes: [
        "Enabled rapid country-by-country comparison of tourism GDP contraction and workforce sensitivity during 2019–2023.",
        "Published a publicly accessible interactive Power BI dashboard alongside documented source preparation on GitHub.",
      ],
    },
  },
  {
    slug: "canadian-cancer-eda",
    title: "Canadian Primary Cancer Cases EDA",
    category: "ML & EDA",
    summary:
      "Longitudinal exploratory data analysis of primary cancer incidence across Canada (1992–2022) using Python to uncover demographic, regional, and data-quality patterns.",
    impact: "30-Year National Dataset",
    image: "/images/eda.png",
    imageAlt:
      "Exploratory Data Analysis chart illustration for Canadian primary cancer cases from 1992 to 2022",
    imagePresentation: "contain",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    links: {
      github:
        "https://github.com/Prabesh789/Exploratory-data-analysis-EDA-/blob/main/data_insights/src/EDA.ipynb",
    },
    caseStudy: {
      problem:
        "Public health datasets spanning three decades often contain reporting gaps, schema shifts, and regional disparities that obscure true long-term disease trends unless systematically audited.",
      approach: [
        "Audited completeness, missingness, outliers, and categorical consistency across 1992–2022 Canadian primary cancer records.",
        "Segmented incidence patterns by age group, sex, geography, and cancer type in reproducible Jupyter notebooks.",
        "Created visual summaries to separate genuine epidemiological shifts from data-collection artifacts.",
      ],
      outcomes: [
        "Delivered a transparent, reproducible Python EDA notebook detailing 30-year national trends and data-quality findings.",
        "Established a clean analytical foundation suitable for downstream forecasting and public-health reporting.",
      ],
    },
  },
  {
    slug: "airbnb-trends-analysis",
    title: "Airbnb Trends Analysis",
    category: "Data & BI",
    summary:
      "Interactive Tableau Public dashboard examining short-term rental pricing by zip code, bedroom count, availability, and host behavior.",
    impact: "Geospatial Pricing View",
    image: "/images/air_bnb.png",
    imageAlt:
      "Tableau dashboard analyzing Airbnb average price by zip code with interactive neighborhood map and bar chart",
    imagePresentation: "contain",
    tools: ["Tableau", "SQL", "Data Visualization", "Market Analysis"],
    links: {
      dashboard:
        "https://public.tableau.com/app/profile/prabesh.rai6215/viz/AirbnbFullProject_17344635039170/Dashboard1",
    },
    caseStudy: {
      problem:
        "Prospective Airbnb hosts and property investors struggle to benchmark nightly pricing across neighborhoods and unit sizes without combining geospatial and listing-level market data.",
      approach: [
        "Aggregated listing prices, bedroom tiers, zip codes, and host availability metrics into a clean Tableau data model.",
        "Built linked geospatial choropleth maps and sorted zip-code price comparisons to expose high-yield micro-markets.",
      ],
      outcomes: [
        "Published an interactive Tableau Public workbook enabling instant exploration of pricing premiums across zip codes and property sizes.",
      ],
    },
  },
  {
    slug: "trek-high-nepal",
    title: "Trek-High Nepal",
    category: "Mobile & Research",
    summary:
      "E-tourism mobile application and undergraduate honours thesis promoting safer trekking in Nepal via real-time route updates and emergency alert capabilities.",
    impact: "BSc Honours Thesis & App",
    image: "/images/trek.png",
    imageAlt:
      "Hiker overlooking Himalayan mountains representing the Trek-High Nepal e-tourism mobile app",
    imagePresentation: "cover",
    tools: ["Flutter", "Dart", "Mobile Architecture", "E-Tourism Research"],
    links: {
      github: "https://github.com/Prabesh789/Trek-High/tree/main",
      thesisPaper:
        "https://drive.google.com/file/d/1GoNvlYWyHyffhsZj33vYVf4kvXLIs2z-/view",
    },
    caseStudy: {
      problem:
        "Trekkers exploring remote Himalayan trails in Nepal frequently lack reliable, consolidated trail condition updates and fast emergency alert workflows.",
      approach: [
        "Conducted academic e-tourism research into trekker safety pain points and digital trail-guidance requirements.",
        "Designed and built a cross-platform Flutter mobile application integrating trail discovery, live route updates, and emergency alert features.",
      ],
      outcomes: [
        "Completed as part of a First Class Honours BSc in Computer Science & Software Engineering, with both open-source code and full thesis paper published.",
      ],
    },
  },
  {
    slug: "notebook-app",
    title: "Notebook",
    category: "Mobile & Research",
    summary:
      "Lightweight, distraction-free mobile note-taking application published on the Google Play Store for fast note creation, editing, and organization.",
    impact: "Published on Google Play",
    image: "/images/note_book.png",
    imageAlt: "Notebook Android app icon showing a yellow notepad and pencil",
    imagePresentation: "icon",
    tools: ["Flutter", "Dart", "Android", "Local Persistence"],
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.prabeshrai.note_book",
    },
    caseStudy: {
      problem:
        "Many mobile note apps are cluttered with accounts, subscriptions, and slow sync screens when users simply want instant, reliable offline note capture.",
      approach: [
        "Engineered a clean, responsive Flutter application focused on rapid CRUD workflows and zero-friction startup.",
        "Packaged, signed, and deployed the production release to the Google Play Store.",
      ],
      outcomes: [
        "Shipped end-to-end from UI design through Google Play publication, demonstrating complete mobile release lifecycle ownership.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
