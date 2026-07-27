import PageHeader from "@/components/PageHeader";
import TopicSection from "@/components/TopicSection";
import QABlock from "@/components/QABlock";
import { cibIntro, cibTopics, cibInterviewQuestions, cibAdvancedQuestions } from "@/data/cib";

export const metadata = { title: "CIB Research & Analytics Handbook" };

export default function CIBPage() {
  return (
    <div>
      <PageHeader
        number="01"
        title="CIB Research & Analytics Handbook"
        description="What the Centralized Research Group (Banking) team actually does, and the full toolkit behind every pitch book."
      />

      <div className="mb-8 rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8a7a5c] mb-2">1.1 What This Team Actually Does</p>
        <div className="space-y-3">
          {cibIntro.split("\n\n").map((p, i) => (
            <p key={i} className="text-base text-[#5c4b32] leading-relaxed whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {cibTopics.map((t) => (
          <TopicSection key={t.id} topic={t} />
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mb-3">1.25 Expected Interview Questions</h2>
        <div className="space-y-2">
          {cibInterviewQuestions.map((q, i) => (
            <QABlock key={`cib-eq-${i}`} id={`cib-eq-${i}`} question={q} />
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mb-3">1.26 Advanced Follow-Up Questions</h2>
        <div className="space-y-2">
          {cibAdvancedQuestions.map((q, i) => (
            <QABlock key={`cib-aq-${i}`} id={`cib-aq-${i}`} question={q} badge="Advanced" />
          ))}
        </div>
      </div>
    </div>
  );
}
