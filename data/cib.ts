import { Topic } from "./types";

export const cibIntro = `The Commercial & Investment Bank (CIB) Research & Analytics — Banking team sits inside J.P. Morgan's Centralized Research Group (CRG). It is not a front-office deal team; it is a support and analytics engine that serves the client bankers who sit across Investment Banking (IB), Commercial Banking (CB), and Global Corporate Banking (GCB).

Think of the structure in three layers:
• Origination layer (front office) — MDs and VPs who own client relationships and pitch deals. They need materials fast, accurate, and client-ready.
• Research & Analytics layer (your team) — builds the market landscapes, financial models, company profiles, and pitch components that the origination layer presents. This is where interns sit.
• Products layer — Securities Services and Treasury Services teams that the Research & Analytics team also supports with benchmarking and relationship reviews.

Your job as an intern is to be the person who, given a company name or a sector, can turn around a clean, banker-ready slide or model within hours — industry landscape, comparable companies, a valuation range, or a summary of a company's credit profile.`;

export const cibTopics: Topic[] = [
  {
    id: "how-ib-works",
    number: "1.2",
    title: "How Investment Banking Works (Foundation)",
    concept: `Investment banking exists to help companies and governments raise capital and execute strategic transactions. It has two broad functions:
• Advisory — M&A advice: should a company buy, sell, or merge; at what price; how should it be structured and financed.
• Underwriting / Capital Raising — helping clients issue equity (IPO, follow-on) or debt (bonds, loans) to raise money from investors.

Revenue comes from advisory fees (typically 1-2% of deal value for large M&A) and underwriting fees/spreads. Banks are organized by industry coverage groups (TMT, Healthcare, Industrials, FIG — Financial Institutions Group) and product groups (M&A, ECM, DCM, Leveraged Finance).`,
    interviewQuestions: ["Walk me through what an investment bank actually does.", "What's the difference between advisory and underwriting revenue?"],
  },
  {
    id: "commercial-banking",
    number: "1.3",
    title: "Commercial Banking",
    concept: `Commercial Banking serves mid-sized and large private companies (distinct from the largest multinational corporates served by CIB's corporate bank) with lending, deposit, and treasury products. Unlike investment banking, CB revenue is driven more by net interest income (the spread between what the bank pays on deposits and earns on loans) than by fees. CB relationship managers rely on Research & Analytics for client health checks and credit opportunity memos before extending or renewing credit lines.`,
  },
  {
    id: "corporate-banking",
    number: "1.4",
    title: "Corporate Banking",
    concept: `Corporate Banking (often folded into GCB — Global Corporate Banking) serves the largest multinational corporations, offering the full suite: lending, treasury, trade finance, and access to capital markets, often globally coordinated across regions. A single global corporate client might have credit facilities in five countries; Corporate Banking coordinates this centrally.`,
  },
  {
    id: "treasury-services",
    number: "1.5",
    title: "Treasury Services",
    concept: `Treasury Services (part of Securities Services/Treasury Services product line) covers cash management, liquidity management, and payments for corporate clients — the plumbing that lets a company move money globally, sweep cash into interest-bearing accounts overnight, and manage FX exposure on receivables/payables. Analysts here build treasury relationship reviews: is the client using the full suite of products the bank offers, or is there a cross-sell opportunity (e.g., a client using only a checking account could also use FX hedging or supply-chain finance)?`,
  },
  {
    id: "markets",
    number: "1.6",
    title: "Markets",
    concept: `"Markets" refers to the sales & trading side of CIB — trading fixed income, currencies, commodities, equities, and derivatives, either on the bank's own book (principal) or on behalf of clients (agency). Research & Analytics supports Markets by producing market landscape slides (who are the active issuers, what are current spreads/yields, how is a sector trading relative to history) that inform both banker pitches and trading desk positioning commentary.`,
  },
  {
    id: "credit",
    number: "1.7",
    title: "Credit",
    concept: `"Credit" here means credit risk assessment on the lending side — determining a borrower's creditworthiness before the bank extends a loan or credit line. This includes ratio analysis (leverage, coverage), industry risk assessment, and monitoring covenants post-close. As an intern, you may build parts of a Credit Opportunity Memo (COM) — a document that argues why the bank should extend new credit to a client, covering the credit story, the risks, and the mitigants.`,
    bridge: "This is a direct analogue to assessing supplier/counterparty feasibility, which you did at Escorts Kubota.",
  },
  {
    id: "ecm",
    number: "1.8",
    title: "Equity Capital Markets (ECM)",
    concept: `ECM advises companies on raising equity capital: IPOs, follow-on offerings, convertible bonds, and block trades. ECM analysts track market windows (is now a good time to issue, given market volatility and comparable recent deals), investor appetite, and relative valuation versus peers. A pitch to a company considering an IPO will typically include: market landscape, comparable company trading multiples, precedent IPO performance, and a recommended valuation range.`,
  },
  {
    id: "dcm",
    number: "1.9",
    title: "Debt Capital Markets (DCM)",
    concept: `DCM advises companies on raising debt: investment-grade bonds, high-yield bonds, leveraged loans, and private placements. Key considerations: current interest rate environment, credit spread levels for the issuer's rating category, and comparable recent bond issuances (precedent transactions). DCM pitch materials include yield curve analysis and spread benchmarking against similarly rated peers.`,
  },
  {
    id: "ma",
    number: "1.10",
    title: "M&A",
    concept: `Mergers & Acquisitions advisory helps clients buy, sell, or merge with other companies. The core analytical toolkit — DCF, comparable companies, precedent transactions — is used to answer one question: what is this company or asset worth, and to whom? As a Research & Analytics intern, you would likely support with company profiles on potential targets/acquirers, preliminary valuation ranges, and industry landscape context (is the sector consolidating? what are recent deal multiples?).`,
  },
  {
    id: "cash-management",
    number: "1.11",
    title: "Cash Management",
    concept: `A subset of Treasury Services: the operational mechanics of a corporate client collecting receivables, paying vendors and payroll, and managing intra-day liquidity across multiple banks and currencies. Analytics work here focuses on pricing analysis (is the bank's cash management pricing competitive) and identifying wallet share opportunities.`,
  },
  {
    id: "trade-finance",
    number: "1.12",
    title: "Trade Finance",
    concept: `Trade Finance products (letters of credit, supply-chain finance, export/import financing) reduce risk in cross-border trade by guaranteeing payment or financing the working-capital gap between shipment and payment.`,
    bridge: "Given your Escorts Kubota experience with export sourcing and lead-time optimisation, this is a natural bridge point — trade finance exists precisely to solve the working-capital and counterparty-risk problems you saw operationally on the supply chain side.",
  },
  {
    id: "pitch-books",
    number: "1.13",
    title: "Pitch Books",
    concept: `A pitch book is the core deliverable of the Research & Analytics function — a PowerPoint deck a Managing Director takes into a client meeting. A typical pitch book structure:
1. Executive summary / situation overview
2. Market and industry landscape
3. Company positioning / SWOT
4. Valuation analysis (comps, precedents, DCF)
5. Illustrative transaction structures
6. Financing considerations
7. Appendix (detailed models, company profiles)

Interns typically build sections 2, 3, 4, and 7 — the evidence base — while senior bankers craft the narrative and strategic recommendation.`,
  },
  {
    id: "valuation",
    number: "1.14",
    title: "Company Valuation",
    concept: `Three primary methodologies, used together to triangulate a valuation range:
• DCF (Discounted Cash Flow) — project future free cash flows, discount to present value using WACC. Sensitive to assumptions on growth and discount rate — always presented as a range, not a point estimate.
• Comparable Companies Analysis ("Comps") — find publicly traded companies similar in business model, size, and growth profile; apply their trading multiples (EV/EBITDA, EV/Revenue, P/E) to the target's financials.
• Precedent Transactions — look at what similar companies actually sold for in past M&A deals; these multiples usually carry a control premium (20-30% higher than trading comps) since a buyer pays extra to gain control.`,
    interviewQuestions: ["Walk me through a DCF.", "Why do precedent transactions usually carry a premium over trading comps?"],
    sampleAnswer: {
      q: "Walk me through a DCF.",
      a: "A DCF values a company based on the present value of its projected future free cash flows. First, project unlevered free cash flow for 5-10 years using revenue growth, margin, capex, and working capital assumptions. Second, calculate a terminal value at the end of the projection period, either via a perpetuity growth rate or an exit multiple. Third, discount both the projection-period cash flows and the terminal value back to today using the WACC. Sum these to get enterprise value, then bridge to equity value by subtracting net debt and minority interests, and adding back non-operating assets.",
    },
  },
  {
    id: "industry-research",
    number: "1.15",
    title: "Industry Research",
    concept: `Building a market/industry landscape means answering: market size (TAM/SAM/SOM), growth rate (CAGR), key players and market share, regulatory environment, and secular trends (digitization, consolidation, ESG pressure).`,
    bridge: "You have direct, demonstrable experience here — your HIPPOS work and your library of industry-analysis decks (Manufacturing, Banking, FMCG, Logistics) follow exactly this TAM/SAM/SOM/CAGR framework.",
  },
  {
    id: "financial-modelling",
    number: "1.16",
    title: "Financial Modelling",
    concept: `Building Excel models that project a company's income statement, balance sheet, and cash flow statement forward, linked with formulas (not hardcoded numbers) so that changing one assumption (e.g., revenue growth) flows through the entire model. Core skills: three-statement modelling, working capital schedules, debt schedules with interest/principal waterfalls, and scenario/sensitivity toggles.`,
  },
  {
    id: "benchmarking",
    number: "1.17",
    title: "Benchmarking",
    concept: `Comparing a client's financial metrics, pricing, or operational KPIs against a peer set to identify gaps or opportunities — e.g., is this client's cash management fee lower than peers with similar transaction volumes? Benchmarking outputs often feed directly into pricing analysis and relationship reviews.`,
  },
  {
    id: "com",
    number: "1.18",
    title: "Credit Opportunity Memo (COM)",
    concept: `An internal document justifying a proposed credit extension — covering borrower overview, industry risk, financial analysis, proposed structure (amount, tenor, covenants, pricing), and risk mitigants. Interns typically draft the financial analysis and industry sections.`,
  },
  {
    id: "treasury-review",
    number: "1.19",
    title: "Treasury Relationship Review",
    concept: `A periodic review of how much of a client's treasury/cash-management "wallet" the bank currently captures versus competitors, and where cross-sell opportunities exist.`,
  },
  {
    id: "client-health",
    number: "1.20",
    title: "Client Health Check",
    concept: `A structured review of a client's financial health (liquidity, leverage, profitability trends) used to flag early warning signs before a covenant breach or credit event, and to inform relationship strategy.`,
  },
  {
    id: "pricing-analysis",
    number: "1.21",
    title: "Pricing Analysis",
    concept: `Evaluating whether the bank's fees/pricing for a given product (loan, cash management, FX) are competitive and profitable relative to the risk and capital consumed, often benchmarked against market data.`,
  },
  {
    id: "internal-approval",
    number: "1.22",
    title: "Internal Approval Documents",
    concept: `Documents required to get internal sign-off (from credit committees, risk committees, or compliance) before executing a transaction or extending credit — combining the financial analysis, structure, and risk sections above into a formal approval package.`,
  },
  {
    id: "tools",
    number: "1.23",
    title: "Tools Used",
    concept: `• Excel — the primary modelling tool: three-statement models, comps tables, sensitivity tables (data tables, goal seek).
• Bloomberg Terminal — market data, company financials, comparable trading multiples, bond pricing, macro data (FA for financial analysis, EQS for equity screening, YAS for bond yield analysis).
• Capital IQ (CapIQ) — company financials, screening tool for comps and precedent transactions, industry classification (GICS).
• PowerPoint — pitch book assembly; interns are often judged heavily on slide "polish" (alignment, consistency, clean formatting).
• PitchBook/Refinitiv (sometimes) — alternative data sources for private company and deal data.`,
  },
  {
    id: "daily-reality",
    number: "1.24",
    title: "How Interns Contribute (Daily Reality)",
    concept: `A typical day: check overnight market moves relevant to live pitches → update a comps table with latest closing prices → pull a company's latest 10-Q/annual report into a company profile slide → build or refine a chart (revenue/EBITDA trend, market share) → respond to a banker's redline on a pitch book → occasionally build a quick valuation sensitivity table on request, under same-day deadlines. The work is less about generating original ideas and more about speed, accuracy, and formatting discipline — a wrong number or misaligned slide in front of a client is a serious error.`,
  },
];

export const cibInterviewQuestions = [
  "Walk me through a DCF.",
  "What is WACC and how do you calculate it?",
  "Why would two companies in the same industry trade at different EV/EBITDA multiples?",
  "What is the difference between enterprise value and equity value?",
  "If a company's stock price goes up, what happens to its EV/EBITDA multiple?",
  "Walk me through how you'd build a comparable companies analysis from scratch.",
  "Why do precedent transactions usually carry a premium over trading comps?",
  "What's on a cash flow statement that isn't on an income statement?",
  "How does a change in working capital affect cash flow?",
  "Why might a company choose debt financing over equity financing?",
  "What's the difference between IB, CB, and Markets at a bank like JPM?",
  "How would you value a company with negative earnings?",
];

export const cibAdvancedQuestions = [
  "If interest rates rise, what happens to DCF valuations, and why?",
  "Two companies have identical EBITDA but different EV/EBITDA multiples — list three possible reasons.",
  "How would you adjust a comps set if your target company is significantly smaller than the peer group?",
  "Walk me through how a leveraged buyout changes a target's capital structure and returns.",
  "Why is EBITDA used as a proxy for cash flow, and what are its limitations?",
  "How would deteriorating credit spreads on the target's existing debt affect a proposed acquisition financing?",
];
