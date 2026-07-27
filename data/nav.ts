export interface NavModule {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  color: string; // tailwind accent class suffix
}

export const modules: NavModule[] = [
  {
    slug: "",
    number: "00",
    title: "Overview",
    short: "Dashboard",
    description: "Your prep command centre",
    color: "slate",
  },
  {
    slug: "cib",
    number: "01",
    title: "CIB Research & Analytics Handbook",
    short: "CIB Handbook",
    description: "What the Banking CRG team does, pitch books, valuation, credit, treasury",
    color: "blue",
  },
  {
    slug: "awm",
    number: "02",
    title: "AWM Risk Analytics Handbook",
    short: "AWM Handbook",
    description: "Newton, market/credit/liquidity risk, VaR, Monte Carlo, portfolio analytics",
    color: "indigo",
  },
  {
    slug: "fundamentals",
    number: "03",
    title: "Banking & Markets Fundamentals",
    short: "Fundamentals",
    description: "Financial statements, valuation, capital structure, macro, Basel",
    color: "cyan",
  },
  {
    slug: "resume",
    number: "04",
    title: "Resume-Based Interview Guide",
    short: "Resume Guide",
    description: "Escorts Kubota, HIPPOS, F1 platform, BAJA SAE — translated to banking language",
    color: "emerald",
  },
  {
    slug: "questions",
    number: "05",
    title: "Technical Question Bank",
    short: "Technical Q Bank",
    description: "160+ questions across accounting, valuation, credit, risk, stats, Excel",
    color: "amber",
  },
  {
    slug: "behavioural",
    number: "06",
    title: "Behavioural Question Bank",
    short: "Behavioural",
    description: "STAR-structured answers for motivation, failure, teamwork, fit",
    color: "rose",
  },
  {
    slug: "current-affairs",
    number: "07",
    title: "Current Affairs & Market Discussion",
    short: "Current Affairs",
    description: "Framework for any current-event-to-markets question, live talking points",
    color: "orange",
  },
  {
    slug: "mocks",
    number: "08",
    title: "Mock Interviews with Model Answers",
    short: "Mock Interviews",
    description: "HR, technical, hiring manager, partner-level, case, guesstimate, brainteaser",
    color: "violet",
  },
  {
    slug: "study-plan",
    number: "09",
    title: "One-Week Study Plan",
    short: "Study Plan",
    description: "Day-by-day plan to sequence everything above before interview day",
    color: "teal",
  },
];
