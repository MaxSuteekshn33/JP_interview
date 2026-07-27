import { StudyDay } from "./types";

export const studyPlan: StudyDay[] = [
  {
    day: "Day 1-2",
    focus: "CIB, AWM, and Fundamentals — read fully",
    tasks: [
      "Read the CIB Research & Analytics Handbook module once, fully.",
      "Read the AWM Risk Analytics Handbook module once, fully.",
      "Read the Banking & Markets Fundamentals module once, fully.",
      "Do not try to memorize — focus on understanding the logic chains (e.g., why rates → WACC → valuation).",
    ],
  },
  {
    day: "Day 3",
    focus: "Resume stories",
    tasks: [
      "Rehearse every item in the Resume-Based Interview Guide out loud, timed to 90 seconds each.",
      "Record yourself if possible and listen back for filler words and pacing.",
      "Make sure every bridge-to-JPM line feels natural, not memorized verbatim.",
    ],
  },
  {
    day: "Day 4",
    focus: "Technical question bank drill",
    tasks: [
      "Drill through the Technical Question Bank category by category.",
      "Cover the question out loud, then check against the model answer.",
      "Flag any category where you consistently freeze — that's where to spend extra time.",
    ],
  },
  {
    day: "Day 5",
    focus: "Behavioural rehearsal",
    tasks: [
      "Rehearse Behavioural Question Bank answers using the STAR framework.",
      "Get a friend or use mirror-practice for at least 5 of the higher-priority questions.",
      "Time each answer — aim for 60-90 seconds, not longer.",
    ],
  },
  {
    day: "Day 6",
    focus: "Current affairs refresh",
    tasks: [
      "Read the Current Affairs & Market Discussion module.",
      "Refresh all current-affairs figures with a live search the same day — do not rely on memorized numbers from this dashboard.",
      "Prepare the 8-item talking points checklist with today's actual figures.",
    ],
  },
  {
    day: "Day 7",
    focus: "Full mock interview",
    tasks: [
      "Run a full mock interview using the Mock Interviews module — ideally with another person playing interviewer.",
      "Cover HR round, one technical round (match to your active track), and one case/guesstimate question.",
      "Do a final pass on any technical questions you were shaky on during Day 4.",
    ],
  },
];

export const glossary = [
  { term: "AWM", definition: "Asset & Wealth Management" },
  { term: "CIB", definition: "Commercial & Investment Bank" },
  { term: "CRG", definition: "Centralized Research Group" },
  { term: "CRO", definition: "Chief Risk Officer" },
  { term: "DCF", definition: "Discounted Cash Flow" },
  { term: "DCM / ECM", definition: "Debt / Equity Capital Markets" },
  { term: "ES", definition: "Expected Shortfall" },
  { term: "FRTB", definition: "Fundamental Review of the Trading Book (Basel market-risk framework)" },
  { term: "NIM", definition: "Net Interest Margin" },
  { term: "PFE", definition: "Potential Future Exposure" },
  { term: "VaR", definition: "Value at Risk" },
  { term: "WACC", definition: "Weighted Average Cost of Capital" },
  { term: "COM", definition: "Credit Opportunity Memo" },
  { term: "EPE", definition: "Expected Positive Exposure" },
  { term: "GCB", definition: "Global Corporate Banking" },
  { term: "LOB", definition: "Line of Business" },
  { term: "AM / WM", definition: "Asset Management / Wealth Management" },
];
