import { TalkingPoint } from "./types";

export const currentAffairsCaution = `Do not memorize any figures in this section as fixed facts to recite in the interview — markets move weekly. Re-verify every number (policy rates, latest deal sizes, growth forecasts) within a day or two of your actual interview date using Bloomberg, RBI/Fed press releases, or a live news search. This section is a framework and a checklist, not a source of truth to quote verbatim.`;

export const rbiContext: TalkingPoint = {
  id: "rbi-context",
  title: "Indian Monetary Policy Backdrop (verify before interview)",
  content: `As of mid-2026 reference material, the RBI's Monetary Policy Committee had held its key repo rate at 5.25% for several consecutive meetings, maintaining a neutral stance amid a weakening rupee, while flagging growing risks from geopolitical conflict and a weak monsoon in its economic assessments. This is a live talking point structure: a central bank holding rates steady while simultaneously citing a geopolitical conflict and a domestic growth risk (monsoon) is a textbook case of a central bank balancing inflation control against growth support under compounding uncertainty — good material for both a CIB macro question and an AWM scenario-analysis question.

How to use this in interview: if asked "what's your view on the current rate environment," don't just recite the number — connect it to what it means. A prolonged pause after previous cuts/hikes signals what the central bank believes about the current policy stance (accommodative, neutral, or restrictive), but flag the live risks (a weakening currency, an active geopolitical conflict, a growth shock) that could force a reassessment either way.`,
};

export const eventToMarketsFramework = [
  {
    step: "1. Transmission channel",
    detail: "How does the event physically affect markets — trade flows, commodity supply, currency, investor sentiment/risk appetite?",
  },
  {
    step: "2. First-order impact",
    detail: "Which asset classes/sectors are directly exposed (e.g., energy-importing economies, shipping/logistics, defense, specific currencies)?",
  },
  {
    step: "3. Second-order impact",
    detail: "How do central banks and governments likely respond (rate policy, fiscal stimulus, sanctions), and what does that do to broader risk assets?",
  },
  {
    step: "4. Portfolio/client implication",
    detail: "What would a risk manager or banker actually do with this — hedge, reduce exposure, reprice credit, or see it as a pitch opportunity (e.g., a client needing FX hedging or restructuring advice)?",
  },
];

export const talkingPointsChecklist = [
  "The latest RBI MPC decision and stance (verify the exact date and number right before your interview).",
  "The latest Fed (US) policy rate decision and any explicit forward guidance.",
  "Any live geopolitical conflict with commodity/trade implications (e.g., Middle East tensions affecting oil and shipping insurance).",
  "One recent large Indian M&A or capital markets deal (IPO/QIP/bond issuance) you can discuss knowledgeably — shows sector engagement.",
  "The general direction of Indian GDP growth and inflation forecasts for the current fiscal year.",
  "Any recent regulatory development relevant to banking (RBI circular, Basel implementation update, SEBI rule change).",
  "One data point on India-specific FDI/FPI flows or the INR trend versus USD.",
  "One current example of a company credit rating action (upgrade/downgrade) you can speak to.",
];
