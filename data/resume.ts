import { ResumeItem } from "./types";

export const resumeItems: ResumeItem[] = [
  {
    id: "escorts-kubota",
    title: "Escorts Kubota Ltd. (Management Trainee, Apr–May 2026)",
    claim: "Streamlined supply chain workflows across procurement and logistics; mapped end-to-end processes across logistics, export sourcing, warehousing, and supply chain; authored a research paper on the impact of the West Asia war on India's exports; assessed supplier feasibility.",
    questions: [
      { q: "How did you map end-to-end logistics?", guidance: "Framework: describe the process you actually followed — identifying stages (procurement → warehousing → export documentation → shipment → delivery), the data you gathered at each stage (lead times, cost per stage, bottleneck points), and the tool/method used (process mapping, stakeholder interviews). Emphasize quantification — bankers respond to numbers, not narrative." },
      { q: "What KPIs improved?", guidance: "Be ready with at least one specific, defensible number (e.g., lead-time reduction %, cost per unit reduction, on-time delivery rate). If exact figures aren't available, frame directionally and be honest about the internship's short duration (\"2 months, so I focused on diagnosing bottlenecks and proposing an improvement roadmap rather than claiming a fully realized KPI change\")." },
      { q: "How did you identify bottlenecks?", guidance: "Data-driven approach: comparing lead times across suppliers/routes, flagging outliers, interviewing operational staff, and cross-referencing against industry benchmarks (NOC — Notice of Change/order cycle — benchmarks, which you have direct experience analyzing)." },
      { q: "How would you quantify supplier risk?", guidance: "Bring in a structured framework: financial health of supplier (credit risk lens — ratio analysis), geographic/geopolitical concentration risk (your West Asia paper is direct evidence here), single-source dependency, and historical delivery reliability. This question is a great bridge to your credit/risk analysis interest for AWM." },
    ],
    bridge: "Assessing supplier feasibility is structurally identical to assessing counterparty/credit risk in a portfolio — you're evaluating an entity's ability and willingness to perform on an obligation, under uncertainty, with geopolitical and financial variables both in play.",
  },
  {
    id: "hippos",
    title: "HIPPOS",
    claim: "Established a think tank bridging academia and public policy; published long-form research on geopolitics; manages 10+ writers and 3 designers; launched a weekly newsletter (7 Minute Saturday) with 10+ editions; built a community of 7,000+ followers.",
    questions: [
      { q: "How do you evaluate source credibility?", guidance: "Framework: primary vs. secondary sources, cross-referencing multiple outlets across political leanings, distinguishing analysis from reporting, and flagging when a claim is contested versus consensus. This maps directly to equity/credit research discipline — analysts must similarly triangulate company disclosures against independent data." },
      { q: "Explain one geopolitical event using economic indicators.", guidance: "Prepare one crisp example in advance (e.g., how a conflict affected oil prices, shipping insurance costs, and downstream inflation) with 2-3 concrete linked indicators — don't improvise this live." },
      { q: "How did you grow the community to 7,000+?", guidance: "Talk concretely about content cadence, platform strategy, and what resonated (a consistent weekly deliverable, credibility from long-form depth). Avoid vague \"consistency and quality\" answers — name the actual mechanism (e.g., carousel format on Instagram driving shareability, or writer specialization deepening credibility)." },
      { q: "How do you prioritize content across 10+ writers?", guidance: "Frame as a resource-allocation and editorial-judgment problem — relevance/timeliness, writer strength-matching, audience demand — directly transferable to how a research analyst prioritizes coverage across companies/sectors with limited time." },
    ],
    bridge: "HIPPOS is effectively a small research and publishing operation under a fixed weekly deadline — commissioning, editing for rigor, and packaging analysis for a specific audience. That's the same discipline as producing a pitch book component or a client-ready risk report on a deadline.",
  },
  {
    id: "f1-platform",
    title: "F1 Analytics Platform (GOAT Simulator)",
    claim: "Built an F1 analytics platform using Claude Code, applying Monte Carlo simulations for race data analysis; full-stack Next.js/TypeScript/Firebase build; 100,000 simulations to rank drivers across eras.",
    questions: [
      { q: "Why Monte Carlo, specifically?", guidance: "Because ranking drivers across different eras (different cars, teammates, competition levels) can't be done with a single deterministic formula — there's genuine uncertainty in how a driver would perform under different conditions. Monte Carlo lets you sample from distributions (representing that uncertainty) many times and see which outcomes are robust across the full range of plausible scenarios, rather than betting everything on one assumption." },
      { q: "Why not deterministic simulation?", guidance: "A deterministic model gives one number under one set of assumptions — fragile to any single wrong assumption. Monte Carlo instead shows the distribution of outcomes, revealing how sensitive the ranking is to uncertainty, and lets you report confidence (e.g., \"Driver X ranks in the top 3 in 85% of simulated scenarios\") instead of a false-precision single rank." },
      { q: "What distributions did you assume?", guidance: "Be honest and specific about your actual implementation choices here (whatever distributions you used for performance variance — even if simplified, e.g., normal distributions around estimated skill levels adjusted for car performance). If simplified, say so and explain what a more rigorous version would add (e.g., fitting historical variance empirically rather than assuming normality)." },
      { q: "How would you validate the model?", guidance: "Backtesting against known, less ambiguous cases (does the model correctly rank drivers with less-disputed historical dominance), sensitivity analysis (does the ranking change a lot if you tweak assumptions — a sign of a fragile model), and out-of-sample checks." },
    ],
    bridge: "The core method is identical to Monte Carlo VaR: define the risk factors/uncertain variables, assign them distributions, simulate a large number of paths, and read the ranking/risk number off the resulting distribution rather than a single point estimate. You built this end-to-end yourself — data pipeline, simulation engine, and the interface to present probabilistic results clearly — which is exactly the kind of 'hands-on quantitative and coding skill' the AWM Risk Analytics JD asks for.",
  },
  {
    id: "west-asia-paper",
    title: "Geopolitical Research / West Asia Paper",
    claim: "Authored a research paper on the impact of the West Asia war on India's exports, assessing supplier feasibility and geopolitical risk.",
    questions: [
      { q: "How does geopolitical risk affect credit spreads?", guidance: "Geopolitical shocks raise perceived default risk for exposed issuers (via disrupted revenue, higher input costs, currency risk), which shows up as wider credit spreads, particularly for issuers with direct regional exposure or FX/commodity sensitivity. Sovereign risk can also spill over into corporate spreads within the affected country." },
      { q: "How does war impact commodity markets?", guidance: "Supply disruption (if the region is a major producer/transit route) drives price spikes and volatility; downstream, this raises input costs for commodity-consuming sectors and can be inflationary broadly, feeding into central bank policy responses." },
      { q: "How would sanctions affect a multinational client?", guidance: "Three layers: direct exposure (assets/revenue frozen or blocked), indirect exposure (supply chain disruption, counterparty risk if trading partners are sanctioned), and compliance risk (need to screen transactions against sanctions lists) — this last point is a genuine AML/compliance angle worth mentioning since the AWM JD is titled 'Global Risk & Compliance Program.'" },
    ],
    bridge: "This paper is your single strongest evidence that you can connect a geopolitical narrative to a quantified market/credit outcome — rehearse it as a 90-second story with a clear transmission-channel logic, not just a list of facts.",
  },
  {
    id: "baja-sae",
    title: "BAJA SAE / Team Knox (Marketing Head, Suspension Engineer)",
    claim: "Conceptualised the marketing team within Team Knox; improved standings from Rank 84 to Top 10 amongst 150+ teams during 2021 BAJA SAE India's Sales Evaluation event; designed and fabricated the double-arm wishbone front suspension subsystem.",
    questions: [
      { q: "Tell me about a leadership challenge.", guidance: "Use the 'improved standings from Rank 84 to Top 10 amongst 150+ teams' achievement — describe the specific decision or process change you drove, not just the outcome. What did you change about how the marketing team operated, pitched, or was structured?" },
      { q: "Conflict management example.", guidance: "Prepare a specific instance from managing the marketing team or mentoring the junior-year team — focus on how you resolved disagreement, not just that you did." },
    ],
    bridge: "BAJA SAE demonstrates project execution under real constraints (budget, timeline, a physical deliverable that either works or doesn't) — the same discipline as delivering a pitch book component on a banker's deadline with no room for error.",
  },
];

export const translationTable = [
  { experience: "Supply chain mapping (Escorts Kubota)", jpmWants: "Process optimization and operational analysis" },
  { experience: "Monte Carlo simulation (F1 platform)", jpmWants: "Quantitative risk modelling" },
  { experience: "F1 dashboard", jpmWants: "Data analytics and visualization" },
  { experience: "Geopolitical research (HIPPOS)", jpmWants: "Macroeconomic and industry analysis" },
  { experience: "Marketing leadership (Team Knox)", jpmWants: "Stakeholder management and communication" },
  { experience: "BAJA SAE", jpmWants: "Project execution under constraints" },
  { experience: "HIPPOS editorial operations", jpmWants: "Research synthesis and structured communication" },
];

export const standardBehaviouralQuestions = [
  "Why engineering to finance?",
  "Why J.P. Morgan?",
  "Why CIB over consulting?",
  "Why AWM Risk (if applying there)?",
  "Why IIT Roorkee, then IIFT?",
  "Tell me about HIPPOS.",
  "Biggest failure.",
  "Time you handled ambiguity.",
  "Working under pressure.",
  "An ethical dilemma you faced.",
];

export const whyEngineeringToFinanceModel = `Don't apologize for the engineering background — position it as an asset: "Engineering trained me to build quantitative models and validate them rigorously — whether that's stress-strain analysis on a suspension system or Monte Carlo simulations on driver performance. What I found through HIPPOS and my own research was that I was consistently drawn to using that same analytical rigor on markets, policy, and capital allocation questions rather than physical systems. An MBA in International Business and this internship are how I'm formalizing that shift, not abandoning the analytical foundation — bringing it into finance."`;

export const resumeTwoMinuteWalkthrough = `"I did my B.Tech in Production Engineering at IIT Roorkee, where I led a marketing team and worked as a suspension engineer for Team Knox's BAJA SAE program — that's where I first built a habit of combining hands-on technical work with structured analysis. Alongside my MBA in International Business at IIFT Kolkata, I founded HIPPOS, a geopolitics and policy research studio that now has over 7,000 members and a 10-plus person editorial team producing weekly research. I also independently built a full-stack analytics platform that runs Monte Carlo simulations to rank Formula 1 drivers statistically across eras — a project that taught me quantitative simulation methodology outside a classroom setting. Most recently, I did a two-month management traineeship at Escorts Kubota, mapping supply chain and export processes and writing a paper connecting the West Asia conflict to India's export risk. All of that is what's pulling me toward a research and analytics role at a bank like J.P. Morgan, where I can apply structured quantitative thinking to real capital markets and risk questions."`;

export const whyHireYouModel = `"Most competing candidates can build a comps table or explain VaR from a textbook. What I bring in addition is that I've actually built a working Monte Carlo simulation engine end-to-end — not as a coursework exercise, but as a live product with 100,000 simulations — and I've run a real content operation with a hard weekly deadline for over a year. That combination of hands-on quantitative build experience and disciplined, deadline-driven research output is less common, and it's directly transferable to both the technical and the deadline-pressure aspects of this role."`;
