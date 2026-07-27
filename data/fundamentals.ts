import { Topic } from "./types";

export const fundamentalsTopics: Topic[] = [
  {
    id: "financial-statements",
    number: "3.1",
    title: "Financial Statements",
    concept: `• Income Statement: Revenue → operating expenses → EBITDA → D&A → EBIT → interest → tax → Net Income, over a period (quarter/year). Shows profitability.
• Balance Sheet: Snapshot at a point in time — Assets = Liabilities + Equity. Shows financial position.
• Cash Flow Statement: Operating, investing, and financing cash flows over a period — reconciles net income to actual cash generated/used, since income statement profit isn't cash (due to non-cash items like D&A and working capital timing).

The three statements are linked: net income flows into the cash flow statement and into retained earnings on the balance sheet; capex on the cash flow statement reduces cash and increases PP&E on the balance sheet; depreciation reduces both net income and the PP&E balance.`,
  },
  {
    id: "ratio-analysis",
    number: "3.2",
    title: "Ratio Analysis",
    concept: `• Liquidity: Current ratio, quick ratio — can the company meet short-term obligations?
• Leverage: Debt/EBITDA, Debt/Equity — how much debt relative to earnings/equity?
• Coverage: EBITDA/Interest Expense — can earnings cover debt service?
• Profitability: Gross margin, EBITDA margin, net margin.
• Efficiency: Asset turnover, inventory turnover, days sales outstanding.`,
  },
  {
    id: "credit-analysis",
    number: "3.3",
    title: "Credit Analysis",
    concept: `Assessing a borrower's ability and willingness to repay debt — combining quantitative ratio analysis (leverage, coverage, cash flow stability) with qualitative factors (industry cyclicality, management quality, competitive position). Output is often an internal or external credit rating.`,
  },
  {
    id: "working-capital",
    number: "3.4",
    title: "Working Capital",
    concept: `Current Assets minus Current Liabilities — the capital tied up in day-to-day operations (receivables + inventory − payables). Rising working capital needs consume cash even if the company is profitable.`,
    bridge: "Directly relevant to your Escorts Kubota supply chain/export sourcing and lead-time work — longer lead times typically increase inventory and working capital needs.",
  },
  {
    id: "capital-structure",
    number: "3.5",
    title: "Capital Structure",
    concept: `The mix of debt and equity a company uses to finance itself. More debt increases financial risk (fixed interest obligations) but can boost equity returns (leverage) and offers a tax shield (interest is tax-deductible); more equity is safer but dilutes ownership and is more expensive (equity investors demand higher returns than lenders for the extra risk they bear).`,
  },
  {
    id: "cost-of-capital",
    number: "3.6",
    title: "Cost of Capital",
    concept: `WACC (Weighted Average Cost of Capital) blends the cost of equity (via CAPM: risk-free rate + beta × equity risk premium) and after-tax cost of debt, weighted by their proportion in the capital structure. Used as the discount rate in a DCF.`,
  },
  {
    id: "ev-vs-equity",
    number: "3.7",
    title: "Enterprise Value vs Equity Value",
    concept: `• Enterprise Value (EV): Value of the entire operating business, capital-structure-neutral = Equity Value + Debt + Preferred + Minority Interest − Cash.
• Equity Value (Market Cap): Value attributable to shareholders only = Share Price × Shares Outstanding. EV is used for operating-performance multiples (EV/EBITDA, EV/Revenue) since EBITDA and revenue are pre-financing metrics; Equity Value is used for P/E since net income is post-financing (post-interest).`,
  },
  {
    id: "dcf-comps-precedents",
    number: "3.8",
    title: "DCF, Comps, Precedents",
    concept: `Key exam-answer discipline: always describe DCF as intrinsic valuation (based on the company's own projected cash generation) versus comps/precedents as relative valuation (based on what the market is currently paying for similar businesses/deals).`,
  },
  {
    id: "roe-roa-nim",
    number: "3.9",
    title: "ROE, ROA, NIM",
    concept: `• ROE (Return on Equity): Net Income / Shareholders' Equity — profitability relative to equity invested.
• ROA (Return on Assets): Net Income / Total Assets — profitability relative to total assets employed, useful for comparing capital intensity across companies/banks.
• NIM (Net Interest Margin): (Interest Income − Interest Expense) / Average Earning Assets — the core profitability metric for a bank's lending business, since banks earn primarily on the spread between what they pay depositors and earn from borrowers.`,
  },
  {
    id: "yield-curve",
    number: "3.10",
    title: "Yield Curve",
    concept: `Plots interest rates across maturities for similar-credit-quality bonds (typically government bonds). A normal upward-sloping curve reflects higher compensation for longer-duration risk; an inverted curve (short rates above long rates) has historically preceded recessions, as it signals markets expect central banks to cut rates in response to a slowing economy.`,
  },
  {
    id: "inflation-rates",
    number: "3.11",
    title: "Inflation, Interest Rates, Monetary Policy",
    concept: `Central banks (e.g., the Fed, RBI) raise interest rates to cool inflation (higher borrowing costs reduce spending/investment) and cut rates to stimulate growth. This directly affects DCF valuations (higher discount rates lower present values), bank NIMs (rate changes affect the spread banks earn), and credit spreads (tighter policy raises default risk for leveraged borrowers).`,
  },
  {
    id: "basel",
    number: "3.12",
    title: "Basel III / Basel IV",
    concept: `International regulatory frameworks setting bank capital, leverage, and liquidity requirements post-2008 crisis (Basel III) and refining risk-weighting and market-risk-capital methodology (Basel IV, including the FRTB — Fundamental Review of the Trading Book — which pushed market risk measurement toward Expected Shortfall over VaR).`,
    bridge: "Directly relevant to your AWM Risk interview: know that regulatory capital requirements are a key reason risk analytics has become more sophisticated (ES, more granular stress testing) over the last decade.",
  },
  {
    id: "macro-indicators",
    number: "3.13",
    title: "Macroeconomic Indicators",
    concept: `GDP growth, inflation (CPI), unemployment, PMI (Purchasing Managers' Index, a leading indicator of manufacturing/services activity), central bank policy rates, and currency movements — the standard toolkit for framing "how would X macro event affect a portfolio/client" questions.`,
  },
  {
    id: "corporate-governance",
    number: "3.14",
    title: "Corporate Governance",
    concept: `The system of rules and practices by which a company is directed and controlled — board composition/independence, executive compensation alignment, shareholder rights, and disclosure quality. Relevant to credit and equity analysis alike, since governance failures are a common precursor to financial distress or fraud.`,
  },
];
