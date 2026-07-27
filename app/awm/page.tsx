import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import QABlock from "@/components/QABlock";
import {
  awmIntro,
  awmRiskTypes,
  awmQuant,
  awmPortfolioAnalytics,
  awmProducts,
  awmSystems,
  awmDailyWork,
  awmInterviewQuestions,
  awmAdvancedQuestions,
} from "@/data/awm";

export const metadata = { title: "AWM Risk Analytics Handbook" };

function GroupHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mt-10 mb-4">{children}</h2>;
}

export default function AWMPage() {
  return (
    <div>
      <PageHeader
        number="02"
        title="AWM Risk Analytics Handbook"
        description="Newton, the AWM Independent Risk system, and the quantitative methods behind daily market and counterparty risk."
      />

      <div className="mb-8 rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7a5c] mb-2">2.1 Team Context</p>
        <p className="text-base text-[#5c4b32] leading-relaxed">{awmIntro}</p>
      </div>

      <GroupHeading>2.2–2.7 Risk Types</GroupHeading>
      <div className="space-y-5">
        {awmRiskTypes.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>

      <GroupHeading>2.8 Quantitative Methods (Deep Dive)</GroupHeading>
      <div className="space-y-5">
        {awmQuant.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>

      <GroupHeading>2.9 Portfolio Analytics</GroupHeading>
      <div className="space-y-5">
        {awmPortfolioAnalytics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>

      <GroupHeading>2.10 Products (Know the Basics)</GroupHeading>
      <div className="grid sm:grid-cols-2 gap-3">
        {awmProducts.map((t) => (
          <div key={t.id} className="rounded-xl border border-[#e0cd9e] bg-[#FBF3DE] p-4">
            <p className="text-base font-semibold text-[#0a1f3d]">{t.title}</p>
            <p className="mt-1 text-sm text-[#6b5a3f] leading-relaxed">{t.concept}</p>
          </div>
        ))}
      </div>

      <GroupHeading>2.11 Systems</GroupHeading>
      <div className="grid sm:grid-cols-2 gap-3">
        {awmSystems.map((t) => (
          <div key={t.id} className="rounded-xl border border-[#e0cd9e] bg-[#FBF3DE] p-4">
            <p className="text-base font-semibold text-[#0a1f3d]">{t.title}</p>
            <p className="mt-1 text-sm text-[#6b5a3f] leading-relaxed">{t.concept}</p>
          </div>
        ))}
      </div>

      <GroupHeading>2.12 Daily Work: 9 AM–6 PM</GroupHeading>
      <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <ol className="space-y-4">
          {awmDailyWork.map((d, i) => (
            <li key={i} className="flex gap-4">
              <span className="shrink-0 w-24 text-sm font-mono font-semibold text-amber-600 pt-0.5">{d.time}</span>
              <div>
                <p className="text-base font-semibold text-[#3a2e1f]">{d.label}</p>
                <p className="text-base text-[#6b5a3f] leading-relaxed mt-0.5">{d.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <GroupHeading>2.13 Expected Interview Questions</GroupHeading>
      <div className="space-y-2">
        {awmInterviewQuestions.map((q, i) => (
          <QABlock key={`awm-eq-${i}`} id={`awm-eq-${i}`} question={q} />
        ))}
      </div>

      <GroupHeading>2.14 Advanced Follow-Up Questions</GroupHeading>
      <div className="space-y-2">
        {awmAdvancedQuestions.map((q, i) => (
          <QABlock key={`awm-aq-${i}`} id={`awm-aq-${i}`} question={q} badge="Advanced" />
        ))}
      </div>
    </div>
  );
}
