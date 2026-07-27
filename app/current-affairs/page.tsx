import PageHeader from "@/components/PageHeader";
import { currentAffairsCaution, rbiContext, eventToMarketsFramework, talkingPointsChecklist } from "@/data/currentAffairs";
import { AlertTriangle, CheckSquare } from "lucide-react";

export const metadata = { title: "Current Affairs & Market Discussion" };

export default function CurrentAffairsPage() {
  return (
    <div>
      <PageHeader
        number="07"
        title="Current Affairs & Market Discussion"
        description="A reusable framework for any 'current event → markets' question, plus what to verify fresh right before your interview."
      />

      <div className="mb-8 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
        <AlertTriangle size={18} className="shrink-0 mt-0.5 text-red-500" />
        <p className="text-base text-red-800 leading-relaxed">{currentAffairsCaution}</p>
      </div>

      <section className="mb-8 rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mb-2">7.1 {rbiContext.title}</h2>
        <div className="space-y-3">
          {rbiContext.content.split("\n\n").map((p, i) => (
            <p key={i} className="text-base text-[#5c4b32] leading-relaxed">{p}</p>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mb-4">7.2 Framework for Any &ldquo;Current Event → Markets&rdquo; Question</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {eventToMarketsFramework.map((f, i) => (
            <div key={i} className="rounded-xl border border-[#e0cd9e] bg-[#FBF3DE] p-4">
              <p className="text-base font-semibold text-[#0a1f3d]">{f.step}</p>
              <p className="mt-1 text-base text-[#6b5a3f] leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-[#8a7a5c] leading-relaxed">
          This structure works whether the interviewer raises a rate decision, a geopolitical flashpoint, a commodity
          shock, or a regulatory change — and it directly showcases the geopolitical-to-economic translation skill
          that differentiates your candidacy.
        </p>
      </section>

      <section className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
        <h2 className="text-lg font-serif font-semibold text-[#0a1f3d] mb-4">7.3 Talking Points to Prepare Concretely Before the Interview</h2>
        <ul className="space-y-2.5">
          {talkingPointsChecklist.map((t, i) => (
            <li key={i} className="flex gap-2.5 text-base text-[#5c4b32] leading-relaxed">
              <CheckSquare size={15} className="shrink-0 mt-0.5 text-amber-500" />
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
