import { Topic } from "./types";

export const awmIntro = `AWM Risk Analytics sits under the Asset & Wealth Management Chief Risk Officer (AWM CRO), who reports to the firm-wide CRO. The team you are targeting — AWM RA (Risk Analytics) — owns and operates Newton, JPM's independent risk system, which calculates market and counterparty risk across Global Equity, Global Fixed Income, and Multi-Asset lines of business, for both Asset Management (AM) and Wealth Management (WM). This is an independent risk function — meaning it exists to challenge and validate, not sit inside, the investment/front-office teams.`;

export const awmRiskTypes: Topic[] = [
  {
    id: "market-risk",
    number: "2.2",
    title: "Market Risk",
    concept: `Market risk is the risk of loss from adverse moves in market prices — interest rates, equity prices, FX rates, credit spreads, commodity prices. For a portfolio, market risk is decomposed by risk factor (e.g., a bond portfolio's risk factors are rate risk, spread risk, and curve-shape risk). AWM RA's job is to measure this risk daily at the portfolio and security level, flag unusual changes, and explain why risk moved (a new position, a market move, or a model change).`,
  },
  {
    id: "credit-risk",
    number: "2.3",
    title: "Credit Risk",
    concept: `Credit risk is the risk that a borrower or counterparty fails to meet its obligations. In a portfolio context (rather than a lending context), this shows up as issuer credit risk (a bond issuer defaults or is downgraded) and counterparty credit risk (the other side of a derivative or repo trade fails to perform).`,
  },
  {
    id: "counterparty-risk",
    number: "2.4",
    title: "Counterparty Risk",
    concept: `Specifically the risk that the counterparty to a derivative, repo, or securities lending transaction defaults before the contract is settled, leaving the firm with replacement cost exposure. Measured using metrics like Potential Future Exposure (PFE) and Expected Positive Exposure (EPE), often simulated via Monte Carlo across the life of the trade.`,
  },
  {
    id: "liquidity-risk",
    number: "2.5",
    title: "Liquidity Risk",
    concept: `The risk that a position cannot be sold (or can only be sold at a steep discount) within a required timeframe — critical for open-ended mutual funds that must meet daily redemptions. Liquidity risk analytics estimate time-to-liquidate a position given typical market volumes without moving the price significantly.`,
  },
  {
    id: "operational-risk",
    number: "2.6",
    title: "Operational Risk",
    concept: `Risk of loss from failed internal processes, systems, people, or external events (e.g., a trade booked incorrectly, a system outage, a cyber incident). Distinct from market/credit risk because it isn't about market moves — it's about process failure.`,
  },
  {
    id: "concentration-risk",
    number: "2.7",
    title: "Concentration Risk",
    concept: `Risk arising from a portfolio being too heavily exposed to a single issuer, sector, country, or risk factor, such that an adverse event in that one area causes outsized loss. Monitored via exposure limits and concentration metrics (e.g., Herfindahl index, top-N exposure).`,
  },
];

export const awmQuant: Topic[] = [
  {
    id: "var-cov",
    number: "2.8a",
    title: "Variance-Covariance (Parametric VaR)",
    concept: `Assumes portfolio returns are normally distributed. Uses the covariance matrix of asset returns to compute portfolio volatility, then VaR = portfolio value × z-score (for the chosen confidence level) × portfolio standard deviation. Fast to compute but weak for portfolios with options (non-linear payoffs) or fat-tailed return distributions.`,
  },
  {
    id: "monte-carlo",
    number: "2.8b",
    title: "Monte Carlo Simulation",
    concept: `Generates thousands (or hundreds of thousands) of random future price paths for each risk factor, based on assumed statistical distributions and correlations, then revalues the portfolio under each simulated path to build a distribution of possible portfolio outcomes.`,
    bridge: "This is directly relevant to your background: your F1 GOAT Simulator ran 100,000 Monte Carlo simulations to rank drivers across eras by simulating race outcomes under uncertainty — structurally the same exercise as simulating thousands of market paths to build a P&L distribution. Be ready to draw this parallel explicitly and correctly.",
  },
  {
    id: "historical-sim",
    number: "2.8c",
    title: "Historical Simulation",
    concept: `Instead of assuming a statistical distribution, this method applies actual historical daily returns (e.g., the last 2-5 years of daily moves) to today's portfolio to build a distribution of hypothetical P&L outcomes. Advantage: captures real fat tails and correlations without a distributional assumption. Disadvantage: limited by the history you have (a period with no crisis won't show crisis-level moves).`,
  },
  {
    id: "expected-shortfall",
    number: "2.8d",
    title: "Expected Shortfall (ES) / Conditional VaR",
    concept: `The average loss given that losses exceed the VaR threshold — answers "if things are bad, how bad on average?" ES is considered a more robust risk measure than VaR because it accounts for the shape of the tail beyond the VaR cutoff, and is increasingly preferred under Basel III/IV market-risk frameworks (FRTB).`,
  },
  {
    id: "var",
    number: "2.8e",
    title: "VaR (Value at Risk)",
    concept: `The maximum expected loss over a given time horizon at a given confidence level (e.g., "1-day 99% VaR of $10M" means there's a 1% chance of losing more than $10M in a single day, under normal market conditions). VaR does not tell you how bad the loss could be beyond that threshold — that's what Expected Shortfall is for.`,
    sampleAnswer: {
      q: "What is VaR and what are its limitations?",
      a: "VaR estimates the maximum loss a portfolio is expected to experience over a given horizon at a given confidence level — for example, a 1-day 99% VaR of $10M means we'd expect to lose more than $10M only 1% of the time under normal conditions. Its key limitations: it says nothing about the severity of losses beyond that threshold, it can understate risk if returns aren't normally distributed (fat tails), and it can be gamed by structuring positions that have small, high-probability gains and rare, catastrophic losses that fall just outside the VaR threshold. That's why firms pair VaR with Expected Shortfall and stress testing.",
    },
  },
  {
    id: "stress-testing",
    number: "2.8f",
    title: "Stress Testing",
    concept: `Applies a specific extreme (but plausible) scenario — historical (e.g., 2008 crisis, COVID shock) or hypothetical (e.g., a 200bps rate shock plus equity market -20%) — to the current portfolio to see the resulting P&L, independent of probability. Unlike VaR, stress tests are not tied to a confidence level; they answer "what if this specific bad thing happens?"`,
  },
  {
    id: "scenario-analysis",
    number: "2.8g",
    title: "Scenario Analysis",
    concept: `Broader than stress testing — models portfolio outcomes under multiple macro/market narratives (e.g., "stagflation scenario," "geopolitical escalation scenario") often combining several risk factor moves simultaneously.`,
    bridge: "This is where your geopolitics background is a genuine differentiator: you can help build economically coherent scenario narratives, not just apply a generic shock.",
  },
  {
    id: "sensitivity",
    number: "2.8h",
    title: "Sensitivity Analysis",
    concept: `Measures how portfolio value changes for a small move in a single risk factor, holding others constant — e.g., "if rates rise 1bp, portfolio value changes by $X" (this is DV01/PV01). Building blocks for Greeks, duration, and stress testing.`,
  },
  {
    id: "greeks",
    number: "2.8i",
    title: "Greeks",
    concept: `For derivatives/options: Delta (sensitivity to underlying price), Gamma (sensitivity of delta to underlying price), Vega (sensitivity to volatility), Theta (sensitivity to time decay), Rho (sensitivity to interest rates). These decompose an option's total risk into its component drivers.`,
  },
  {
    id: "beta",
    number: "2.8j",
    title: "Beta",
    concept: `Measures a security's or portfolio's sensitivity to overall market moves (systematic risk). A beta of 1.2 means the position tends to move 1.2x the market. Used in factor models and cost-of-equity calculations (CAPM).`,
  },
  {
    id: "duration",
    number: "2.8k",
    title: "Duration",
    concept: `For fixed income: measures a bond's price sensitivity to a change in interest rates (roughly, % price change for a 1% yield change). Modified duration gives a linear approximation; convexity corrects for the fact that the price-yield relationship is actually curved.`,
  },
  {
    id: "convexity",
    number: "2.8l",
    title: "Convexity",
    concept: `The second-order correction to duration — captures the curvature in the bond price-yield relationship, meaning bond prices rise more (or fall less) than duration alone predicts for large yield moves. Higher convexity is generally favorable to a bondholder.`,
  },
  {
    id: "correlation",
    number: "2.8m",
    title: "Correlation",
    concept: `Measures how two risk factors or assets move together, ranging from -1 to +1. Critical input to portfolio VaR (diversification benefit depends on correlations being less than 1) and can change abruptly in stressed markets ("correlations go to 1 in a crisis").`,
  },
  {
    id: "factor-models",
    number: "2.8n",
    title: "Factor Models",
    concept: `Decompose portfolio/security returns into exposures to common risk factors (e.g., market, size, value, momentum for equities; rates, spread, curve for fixed income) plus idiosyncratic risk. Used both for risk attribution and for building more computationally tractable VaR models than full covariance matrices across every individual security.`,
  },
];

export const awmPortfolioAnalytics: Topic[] = [
  {
    id: "portfolio-construction",
    number: "2.9a",
    title: "Portfolio Construction",
    concept: `Combining assets to meet a return objective within risk constraints, often using mean-variance optimization (Markowitz) or risk-parity approaches.`,
  },
  {
    id: "risk-attribution",
    number: "2.9b",
    title: "Risk Attribution",
    concept: `Decomposing total portfolio risk (e.g., VaR) into contributions from individual positions or risk factors — which holding is actually driving the risk number.`,
  },
  {
    id: "performance-attribution",
    number: "2.9c",
    title: "Performance Attribution",
    concept: `Decomposing portfolio returns into components — asset allocation effect, security selection effect, currency effect — versus a benchmark.`,
  },
  {
    id: "asset-allocation",
    number: "2.9d",
    title: "Asset Allocation",
    concept: `The strategic decision of how much to hold in each asset class (equities, bonds, alternatives) based on risk/return objectives and constraints.`,
  },
  {
    id: "diversification",
    number: "2.9e",
    title: "Diversification",
    concept: `Combining imperfectly correlated assets to reduce total portfolio risk without proportionally reducing expected return.`,
  },
  {
    id: "portfolio-optimization",
    number: "2.9f",
    title: "Portfolio Optimization",
    concept: `Mathematical techniques (often quadratic programming) to find the asset weights that maximize return for a given risk level, or minimize risk for a given return.`,
  },
];

export const awmProducts: Topic[] = [
  { id: "equity", number: "2.10a", title: "Equity", concept: "Ownership shares in a company; risk driven by price volatility, sector/factor exposures." },
  { id: "bonds", number: "2.10b", title: "Bonds", concept: "Debt instruments; risk driven by interest rate, credit spread, and duration." },
  { id: "etfs", number: "2.10c", title: "ETFs", concept: "Exchange-traded funds tracking an index or basket; risk is largely a blend of underlying constituent risk plus tracking error." },
  { id: "mutual-funds", number: "2.10d", title: "Mutual Funds", concept: "Pooled investment vehicles, priced once daily (NAV); redemption liquidity is a key risk consideration." },
  { id: "derivatives", number: "2.10e", title: "Derivatives", concept: "Contracts whose value derives from an underlying asset (options, futures, swaps) — used for hedging or leveraged exposure; non-linear payoffs need more sophisticated risk measurement (Monte Carlo, Greeks)." },
  { id: "options", number: "2.10f", title: "Options", concept: "Right (not obligation) to buy/sell at a set price; risk captured via Greeks." },
  { id: "futures", number: "2.10g", title: "Futures", concept: "Standardized exchange-traded contracts to buy/sell an asset at a future date/price; linear payoff, margined daily." },
  { id: "swaps", number: "2.10h", title: "Swaps", concept: "Bilateral contracts to exchange cash flows (e.g., interest rate swap: fixed for floating); large notional, counterparty risk matters." },
];

export const awmSystems: Topic[] = [
  { id: "newton", number: "2.11a", title: "Newton", concept: "JPM's proprietary AWM independent risk system — calculates exposures/analytics across Global Equity, Fixed Income, Multi-Asset for AM and WM." },
  { id: "riskmetrics", number: "2.11b", title: "RiskMetrics", concept: "An industry-standard risk analytics framework/methodology (originally from J.P. Morgan in the 1990s) for VaR calculation — worth knowing the history, since JPM effectively invented modern VaR methodology." },
  { id: "bloomberg-awm", number: "2.11c", title: "Bloomberg", concept: "Market data and risk analytics (PORT function for portfolio risk, VaR functions)." },
  { id: "portfolio-valuation", number: "2.11d", title: "Portfolio Valuation", concept: "Independent pricing of positions (marking to market/model) to ensure risk calculations use accurate, non-front-office-sourced prices." },
  { id: "independent-risk", number: "2.11e", title: "Independent Risk Systems", concept: "The broader category Newton belongs to — systems run by risk (not the investment desk) to ensure an unbiased, controlled view of exposure." },
];

export const awmDailyWork = [
  { time: "9:00–10:00", label: "Daily validation", detail: "Check overnight risk runs from Newton for the portfolios you cover. Are the VaR, sensitivity, and stress numbers reasonable versus yesterday? Flag any system breaks, missing prices, or stale data." },
  { time: "10:00–11:30", label: "Exposure calculation & investigation", detail: "For any portfolio with a significant day-over-day risk change, determine the driver: new trade, market move, or a model/data issue. This requires decomposing risk by position and by factor." },
  { time: "11:30–1:00", label: "Risk reports", detail: "Compile/refresh daily and weekly risk reports for AWM Senior Management — summarizing VaR, stress test results, limit utilization, and any breaches." },
  { time: "1:00–2:00", label: "Global team calls", detail: "Sync with Hong Kong (handover from Asia session), London/EMEA, and New York teams — risk is monitored 24 hours as portfolios trade globally; analysts hand off open issues across time zones." },
  { time: "2:00–4:00", label: "Stress testing & scenario work", detail: "Run and analyze the results of standard and ad hoc stress scenarios; investigate portfolios with outsized stress losses relative to their VaR." },
  { time: "4:00–5:00", label: "Explaining portfolio changes", detail: "Prepare clear, concise explanations (\"risk commentary\") for why a portfolio's risk profile changed, for presentation to risk managers and portfolio managers." },
  { time: "5:00–6:00", label: "Presenting to senior managers / wrap-up", detail: "Present findings from the day, escalate any limit breaches or model concerns, and prepare the handover for the next region's session." },
];

export const awmInterviewQuestions = [
  "What is VaR and what are its limitations?",
  "Explain the difference between VaR and Expected Shortfall.",
  "Walk me through how Monte Carlo simulation is used in risk management.",
  "What's the difference between historical simulation and parametric (variance-covariance) VaR?",
  "What is duration, and how does convexity refine it?",
  "How would you stress test a fixed income portfolio for a rate shock?",
  "Why might correlations between asset classes change in a crisis?",
  "What is counterparty risk and how is it different from market risk?",
  "Explain Delta and Gamma in simple terms.",
  "Why is a bank's own independent risk system (like Newton) necessary if the front office already prices its books?",
];

export const awmAdvancedQuestions = [
  "If your Monte Carlo VaR and your parametric VaR disagree significantly for the same portfolio, what would you investigate first?",
  "How would fat tails in return distributions cause parametric VaR to understate risk?",
  "Explain how a 99% 1-day VaR would be scaled to a 10-day VaR, and what assumption that scaling relies on (square-root-of-time rule) — and why that assumption can break down.",
  "How does the choice of historical lookback window affect historical simulation VaR during and after a crisis?",
  "In a portfolio with options, why can VaR based only on Delta (linear approximation) be misleading?",
  "How would you design a stress scenario combining a geopolitical shock with a rates shock, and what correlations would you need to assume?",
];
