import { MockRound } from "@/data/types";

export default function MockExchange({ round }: { round: MockRound }) {
  return (
    <section className="rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 sm:p-6">
      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d]">{round.title}</h2>
      <p className="mt-1 text-base text-[#6b5a3f]">{round.description}</p>

      <div className="mt-5 space-y-3">
        {round.exchanges.map((ex, i) => {
          const isInterviewer = ex.speaker === "Interviewer";
          return (
            <div key={i} className={`flex ${isInterviewer ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-lg leading-relaxed ${
                  isInterviewer
                    ? "bg-[#EFE0BC] text-[#4a3b25] rounded-tl-sm"
                    : "bg-[#0a1f3d] text-slate-100 rounded-tr-sm"
                }`}
              >
                <p
                  className={`text-[10px] font-semibold uppercase tracking-wide mb-1 ${
                    isInterviewer ? "text-[#8a7a5c]" : "text-amber-400"
                  }`}
                >
                  {ex.speaker}
                </p>
                {ex.text}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
