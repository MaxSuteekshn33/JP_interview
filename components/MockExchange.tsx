import { MockRound } from "@/data/types";

export default function MockExchange({ round }: { round: MockRound }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-serif font-semibold text-[#0a1f3d]">{round.title}</h2>
      <p className="mt-1 text-sm text-slate-500">{round.description}</p>

      <div className="mt-5 space-y-3">
        {round.exchanges.map((ex, i) => {
          const isInterviewer = ex.speaker === "Interviewer";
          return (
            <div key={i} className={`flex ${isInterviewer ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  isInterviewer
                    ? "bg-slate-100 text-slate-700 rounded-tl-sm"
                    : "bg-[#0a1f3d] text-slate-100 rounded-tr-sm"
                }`}
              >
                <p
                  className={`text-[10px] font-semibold uppercase tracking-wide mb-1 ${
                    isInterviewer ? "text-slate-400" : "text-amber-400"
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
