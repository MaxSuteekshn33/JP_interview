import { MockRound } from "./types";

export const mockRounds: MockRound[] = [
  {
    id: "hr",
    title: "HR Round (Screening)",
    description: "Focused on fit, motivation, and a clean 2-minute resume walkthrough. Screeners are checking for coherence and genuine interest, not technical depth.",
    exchanges: [
      { speaker: "Interviewer", text: "Walk me through your resume in two minutes." },
      { speaker: "Candidate", text: "I did my B.Tech in Production Engineering at IIT Roorkee, where I led a marketing team and worked as a suspension engineer for Team Knox's BAJA SAE program — that's where I first built a habit of combining hands-on technical work with structured analysis. Alongside my MBA in International Business at IIFT Kolkata, I founded HIPPOS, a geopolitics and policy research studio that now has over 7,000 members and a 10-plus person editorial team producing weekly research. I also independently built a full-stack analytics platform that runs Monte Carlo simulations to rank Formula 1 drivers statistically across eras — a project that taught me quantitative simulation methodology outside a classroom setting. Most recently, I did a two-month management traineeship at Escorts Kubota, mapping supply chain and export processes and writing a paper connecting the West Asia conflict to India's export risk. All of that is what's pulling me toward a research and analytics role at a bank like J.P. Morgan, where I can apply structured quantitative thinking to real capital markets and risk questions." },
      { speaker: "Interviewer", text: "Why should we hire you over other candidates with finance backgrounds?" },
      { speaker: "Candidate", text: "Most competing candidates can build a comps table or explain VaR from a textbook. What I bring in addition is that I've actually built a working Monte Carlo simulation engine end-to-end — not as a coursework exercise, but as a live product with 100,000 simulations — and I've run a real content operation with a hard weekly deadline for over a year. That combination of hands-on quantitative build experience and disciplined, deadline-driven research output is less common, and it's directly transferable to both the technical and the deadline-pressure aspects of this role." },
    ],
  },
  {
    id: "technical-cib",
    title: "Technical Round (CIB Track)",
    description: "Tests core valuation mechanics and whether you can reason through a follow-up rather than just recite a memorized answer.",
    exchanges: [
      { speaker: "Interviewer", text: "Walk me through a DCF." },
      { speaker: "Candidate", text: "A DCF values a company based on the present value of its projected future free cash flows. First, project unlevered free cash flow for 5-10 years using revenue growth, margin, capex, and working capital assumptions. Second, calculate a terminal value at the end of the projection period, either via a perpetuity growth rate or an exit multiple. Third, discount both the projection-period cash flows and the terminal value back to today using the WACC. Sum these to get enterprise value, then bridge to equity value by subtracting net debt and minority interests, and adding back non-operating assets." },
      { speaker: "Interviewer", text: "If the risk-free rate rises by 100bps, what happens to your valuation, all else equal?" },
      { speaker: "Candidate", text: "WACC rises because the cost of equity (via CAPM) increases with the risk-free rate, and the cost of debt may also rise if it's linked to benchmark rates. A higher discount rate reduces the present value of both the projection-period cash flows and the terminal value, so the DCF valuation falls — the effect is usually larger on terminal value since it's the most distant and largest single cash flow being discounted." },
      { speaker: "Interviewer", text: "Would this affect a low-growth mature company or a high-growth company more?" },
      { speaker: "Candidate", text: "A high-growth company more, because more of its value sits in cash flows further out in time (or in the terminal value), and those distant cash flows are discounted more heavily for a given change in the discount rate than near-term cash flows — this is basically a duration effect, similar to how a longer-duration bond is more sensitive to rate changes than a short-duration bond." },
    ],
  },
  {
    id: "technical-awm",
    title: "Technical Round (AWM Track)",
    description: "Tests whether you understand risk methodology deeply enough to critique it, not just define it — and whether you can bridge to your own quantitative project credibly.",
    exchanges: [
      { speaker: "Interviewer", text: "Explain Monte Carlo simulation and where you've used it." },
      { speaker: "Candidate", text: "Monte Carlo simulation generates a large number of random paths for the underlying risk factors — say, interest rates or equity prices — based on assumed distributions and correlations, then revalues the portfolio under each simulated path to build a full distribution of potential outcomes. I actually built a version of this logic for a non-finance problem: my F1 driver-ranking platform ran 100,000 Monte Carlo simulations of race outcomes, sampling each driver's performance from a distribution influenced by car era, teammate comparisons, and qualifying/race pace, to produce a probabilistic ranking rather than a single deterministic answer. The core discipline — define your random variables and their distributions, simulate many times, and read off the distribution of outcomes rather than trusting one number — is identical to how Monte Carlo VaR is built from simulated market paths." },
      { speaker: "Interviewer", text: "How would you validate that your simulation is producing sensible outputs?" },
      { speaker: "Candidate", text: "I'd start with backtesting against known, less ambiguous cases — for my F1 platform, checking whether widely-agreed dominant seasons produced correspondingly high rankings. In a risk context, that's checking whether historical stress periods produce VaR breaches at roughly the expected frequency. I'd also run sensitivity checks — does the output change drastically for small changes in assumed distributions or correlations? A model that swings wildly from small assumption changes needs more scrutiny before being trusted for a real decision." },
      { speaker: "Interviewer", text: "What's a weakness of Monte Carlo simulation generally?" },
      { speaker: "Candidate", text: "It's only as good as the assumed distributions and correlation structure you feed it — if you assume normal distributions and the real world has fat tails, or if you assume constant correlations that actually spike during stress, the simulation will understate tail risk even with many simulation paths. It's also computationally expensive relative to parametric approaches, which matters for large real-time risk systems like Newton." },
    ],
  },
  {
    id: "hiring-manager",
    title: "Hiring Manager Round (Fit + Judgment)",
    description: "Tests judgment under ambiguity and whether you can connect a personal example to the actual demands of the role.",
    exchanges: [
      { speaker: "Interviewer", text: "Tell me about a time you had to make a call with incomplete information, and how you'd apply that instinct here." },
      { speaker: "Candidate", text: "At Escorts Kubota, I was asked to assess supplier feasibility for export sourcing with only two months on the ground and no full historical delivery dataset for several suppliers. I explicitly flagged what I didn't have data on, used the data I did have — lead time variance, geographic concentration, financial health indicators — to narrow the risk ranking rather than guess, and presented my recommendation with the specific caveats attached rather than false confidence. That same discipline — making a defensible call under time pressure while being explicit about what you don't know — is exactly what a risk analyst does daily when explaining a portfolio risk change before all the data is in." },
    ],
  },
  {
    id: "partner-level",
    title: "Partner-Level Discussion (Judgment & Business Sense)",
    description: "Open-ended, tests business maturity and whether you can offer a genuine point of view rather than just agreeing with the interviewer.",
    exchanges: [
      { speaker: "Interviewer", text: "If you were advising AWM's Risk team on one thing to improve in how they communicate geopolitical risk to senior management, what would you suggest?" },
      { speaker: "Candidate", text: "From building HIPPOS, I've seen that geopolitical analysis often fails not from lack of information but from being presented either too qualitatively — no quantified market linkage — or too quantitatively, a stress number with no narrative of why. I'd suggest pairing every geopolitical stress scenario with a short, plain-language transmission-channel narrative — how exactly does this event reach the portfolio — alongside the quantified P&L impact, so senior management can sanity-check the number against the story, not just see a number in isolation." },
    ],
  },
  {
    id: "case-style",
    title: "Case-Style Question",
    description: "Tests structured financial reasoning on an open-ended prompt — the answer matters less than the structure and explicit trade-offs.",
    exchanges: [
      { speaker: "Interviewer", text: "A mid-sized Indian pharmaceutical exporter is considering raising $200M — should they use debt or equity, and why?" },
      { speaker: "Candidate", text: "I'd structure this around four questions. First, current leverage and cash flow stability — can they service more debt without straining coverage ratios? Second, growth stage — if they're still scaling and cash flows are volatile, equity avoids over-leveraging before cash flows stabilize; if cash flows are predictable, debt is cheaper and preserves ownership. Third, current market conditions — where are credit spreads for their rating category, and is the IPO/follow-on market receptive right now? Fourth, strategic considerations — how dilution-averse is management, and what's the use of proceeds — capex, an acquisition, or refinancing, since that affects the right instrument and tenor. I'd conclude with a reasoned recommendation but explicitly flag which of these four factors the recommendation is most sensitive to." },
    ],
  },
  {
    id: "guesstimate",
    title: "Guesstimate",
    description: "Tests structured estimation under uncertainty, not the precision of the final number — always show your work out loud.",
    exchanges: [
      { speaker: "Interviewer", text: "Estimate the annual size of India's genuine express/air-cargo export market." },
      { speaker: "Candidate", text: "I'd anchor to India's total goods export figure, which I'd estimate is in the few-hundred-billion-dollar range annually. Air/express cargo is typically a small single-digit percentage of total export value by volume, but a higher share of value since air cargo is reserved for high-value, time-sensitive goods like pharma and electronics components. I'd sanity-check that estimate against known e-commerce and pharma export growth trends, which have been pushing air-cargo share up structurally. I don't have the exact current figure memorized, so I'd flag that this is a structured estimate, not a sourced number, and that I'd verify the actual figure before using it in any client-facing context." },
    ],
  },
  {
    id: "brainteaser",
    title: "Brainteaser",
    description: "Tests logical structuring under time pressure — walk through your reasoning step by step rather than jumping to the answer.",
    exchanges: [
      { speaker: "Interviewer", text: "You have 8 balls, one of which is heavier. Using a balance scale twice, how do you find it?" },
      { speaker: "Candidate", text: "Split into groups of 3, 3, and 2. Weigh the two groups of 3 against each other. If they balance, the heavy ball is in the remaining group of 2 — weigh those two against each other and the heavier one is the answer. If the two groups of 3 don't balance, take the heavier group of 3 and weigh two of those balls against each other — if they balance, the third untested ball is heavy; if they don't, the heavier one shown is the answer." },
    ],
  },
  {
    id: "current-affairs",
    title: "Current Affairs Question",
    description: "Tests whether you can connect a live event to concrete portfolio/credit implications using a repeatable framework, not memorized facts.",
    exchanges: [
      { speaker: "Interviewer", text: "How would a prolonged Middle East conflict affect an Indian bank's corporate loan book?" },
      { speaker: "Candidate", text: "Applying a transmission-channel framework: first, the transmission channel is oil import costs and shipping insurance, since India imports the large majority of its crude. First-order impact is margin pressure on oil-import-dependent sectors like aviation, chemicals, and logistics, with credit quality strain on the most exposed borrowers in those sectors. Second-order impact is a possible RBI policy response if the resulting inflation becomes persistent, plus potential currency pressure raising the cost of dollar-denominated corporate debt for Indian companies. The portfolio implication is increased monitoring and possibly tighter limits on exposed sectors, and potential re-pricing of credit lines to reflect the elevated risk." },
    ],
  },
];
