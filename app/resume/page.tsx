import PageHeader from "@/components/PageHeader";
import {
  resumeItems,
  translationTable,
  standardBehaviouralQuestions,
  whyEngineeringToFinanceModel,
  resumeTwoMinuteWalkthrough,
  whyHireYouModel,
} from "@/data/resume";
import { Lightbulb } from "lucide-react";

export const metadata = { title: "Resume-Based Interview Guide" };

export default function ResumePage() {
  return (
    <div>
      <PageHeader
        number="04"
        title="Resume-Based Interview Guide"
        description="Interviewers spend 60-70% of interview time cross-examining your resume. Every major line, with probing questions and model frameworks."
      />

      <div className="space-y-6">
        {resumeItems.map((item) => (
          <section key={item.id} className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
            <h2 className="text-lg font-serif font-semibold text-[#0a1f3d]">{item.title}</h2>
            <p className="mt-1.5 text-base text-[#6b5a3f] italic leading-relaxed">&ldquo;{item.claim}&rdquo;</p>

            <div className="mt-4 space-y-3">
              {item.questions.map((qa, i) => (
                <div key={i} className="rounded-xl bg-[#F6EAC9] border border-[#e0cd9e] p-4">
                  <p className="text-base font-semibold text-[#3a2e1f]">Q: {qa.q}</p>
                  <p className="mt-1.5 text-base text-[#5c4b32] leading-relaxed">{qa.guidance}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4">
              <Lightbulb size={16} className="shrink-0 mt-0.5 text-amber-600" />
              <p className="text-base text-amber-900 leading-relaxed">
                <span className="font-semibold">Bridge to JPM: </span>
                {item.bridge}
              </p>
            </div>
          </section>
        ))}
      </div>

      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mt-10 mb-4">4.6 Master Translation Table</h2>
      <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] overflow-hidden">
        <table className="w-full text-base">
          <thead>
            <tr className="bg-[#F6EAC9] border-b border-[#e0cd9e]">
              <th className="text-left px-4 py-3 font-semibold text-[#6b5a3f] text-sm uppercase tracking-wide">Your Experience</th>
              <th className="text-left px-4 py-3 font-semibold text-[#6b5a3f] text-sm uppercase tracking-wide">What JPM Interviewers Want to Hear</th>
            </tr>
          </thead>
          <tbody>
            {translationTable.map((row, i) => (
              <tr key={i} className={i % 2 ? "bg-[#FBF3DE]" : "bg-[#F6EAC9]/50"}>
                <td className="px-4 py-3 text-[#4a3b25] border-t border-[#ecdfc0]">{row.experience}</td>
                <td className="px-4 py-3 text-[#5c4b32] border-t border-[#ecdfc0]">{row.jpmWants}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mt-10 mb-4">4.7 Standard Behavioural Questions to Prepare Fully</h2>
      <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
          {standardBehaviouralQuestions.map((q, i) => (
            <li key={i} className="text-base text-[#5c4b32] leading-relaxed">· {q}</li>
          ))}
        </ul>
      </div>

      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mt-10 mb-4">Model Frameworks</h2>
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
          <p className="text-base font-semibold text-[#3a2e1f] mb-1.5">&ldquo;Walk me through your resume in two minutes.&rdquo;</p>
          <p className="text-base text-[#5c4b32] leading-relaxed italic">{resumeTwoMinuteWalkthrough}</p>
        </div>
        <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
          <p className="text-base font-semibold text-[#3a2e1f] mb-1.5">&ldquo;Why engineering to finance?&rdquo;</p>
          <p className="text-base text-[#5c4b32] leading-relaxed italic">{whyEngineeringToFinanceModel}</p>
        </div>
        <div className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
          <p className="text-base font-semibold text-[#3a2e1f] mb-1.5">&ldquo;Why should we hire you over other candidates?&rdquo;</p>
          <p className="text-base text-[#5c4b32] leading-relaxed italic">{whyHireYouModel}</p>
        </div>
      </div>
    </div>
  );
}
