"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import QABlock from "@/components/QABlock";
import { questions, questionCategories } from "@/data/questions";
import { useProgress } from "@/lib/progress";
import { Search } from "lucide-react";

export default function QuestionsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [track, setTrack] = useState<string>("All");
  const { count } = useProgress();

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (category !== "All" && q.category !== category) return false;
      if (track !== "All" && q.track !== track && q.track !== "Both") return false;
      if (query && !q.question.toLowerCase().includes(query.toLowerCase()) && !(q.answer ?? "").toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [query, category, track]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof questions>();
    for (const q of filtered) {
      if (!map.has(q.category)) map.set(q.category, []);
      map.get(q.category)!.push(q);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const allIds = questions.map((q) => q.id);
  const doneCount = count(allIds);

  return (
    <div>
      <PageHeader
        number="05"
        title="Technical Question Bank"
        description={`${questions.length} questions across accounting, valuation, credit, markets, quantitative risk, statistics, and Excel — most with full model answers. ${doneCount} reviewed so far.`}
      />

      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a7a5c]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions and answers…"
            className="w-full rounded-lg border border-[#e0cd9e] bg-[#FBF3DE] pl-9 pr-3 py-2.5 text-base text-[#4a3b25] placeholder:text-[#8a7a5c] focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>
        <select
          value={track}
          onChange={(e) => setTrack(e.target.value)}
          className="rounded-lg border border-[#e0cd9e] bg-[#FBF3DE] px-3 py-2.5 text-base text-[#5c4b32] focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          <option value="All">All tracks</option>
          <option value="CIB">CIB</option>
          <option value="AWM">AWM</option>
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-[#e0cd9e] bg-[#FBF3DE] px-3 py-2.5 text-base text-[#5c4b32] focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          <option value="All">All categories</option>
          {questionCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {grouped.length === 0 && (
        <p className="text-base text-[#8a7a5c] py-10 text-center">No questions match your filters.</p>
      )}

      <div className="space-y-8">
        {grouped.map(([cat, qs]) => (
          <div key={cat}>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-base font-serif font-semibold text-[#0a1f3d]">{cat}</h2>
              <span className="text-sm text-[#8a7a5c]">({qs.length})</span>
            </div>
            <div className="space-y-2">
              {qs.map((q) => (
                <QABlock key={q.id} id={q.id} question={q.question} answer={q.answer} badge={q.difficulty} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
