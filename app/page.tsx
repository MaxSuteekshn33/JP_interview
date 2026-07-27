"use client";

import Link from "next/link";
import { modules } from "@/data/nav";
import { cibTopics } from "@/data/cib";
import { awmRiskTypes, awmQuant, awmPortfolioAnalytics, awmProducts, awmSystems } from "@/data/awm";
import { fundamentalsTopics } from "@/data/fundamentals";
import { questions } from "@/data/questions";
import { behaviouralQuestions } from "@/data/behavioural";
import { useProgress } from "@/lib/progress";
import { ArrowRight, Landmark, ShieldAlert, BookOpen, User, HelpCircle, MessageSquareHeart, Newspaper, Users, CalendarCheck } from "lucide-react";

const awmAllIds = [...awmRiskTypes, ...awmQuant, ...awmPortfolioAnalytics, ...awmProducts, ...awmSystems].map((t) => t.id);
const cibIds = cibTopics.map((t) => t.id);
const fundamentalsIds = fundamentalsTopics.map((t) => t.id);
const questionIds = questions.map((q) => q.id);
const behaviouralIds = behaviouralQuestions.map((b) => b.id);

const moduleIdMap: Record<string, string[]> = {
  cib: cibIds,
  awm: awmAllIds,
  fundamentals: fundamentalsIds,
  questions: questionIds,
  behavioural: behaviouralIds,
};

const icons: Record<string, React.ElementType> = {
  cib: Landmark,
  awm: ShieldAlert,
  fundamentals: BookOpen,
  resume: User,
  questions: HelpCircle,
  behavioural: MessageSquareHeart,
  "current-affairs": Newspaper,
  mocks: Users,
  "study-plan": CalendarCheck,
};

export default function Home() {
  const { count } = useProgress();
  const trackableModules = Object.keys(moduleIdMap);
  const totalItems = trackableModules.reduce((sum, k) => sum + moduleIdMap[k].length, 0);
  const totalDone = trackableModules.reduce((sum, k) => sum + count(moduleIdMap[k]), 0);
  const overallPct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

  return (
    <div>
      <header className="mb-8">
        <p className="text-sm font-semibold tracking-[0.2em] text-amber-600 uppercase mb-2">
          Prep Dashboard
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-semibold text-[#0a1f3d] leading-tight">
          J.P. Morgan CIB &amp; AWM
          <br />
          Summer Internship 2027
        </h1>
        <p className="mt-3 text-[#5c4b32] max-w-2xl text-lg">
          CIB Research &amp; Analytics — Banking (Mumbai) and Global Risk &amp; Compliance Program, AWM
          Risk Analytics (India). Nine modules, built directly from both job descriptions and your resume.
        </p>
      </header>

      <div className="mb-10 rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-base font-medium text-[#5c4b32]">Overall review progress</p>
          <p className="text-base font-semibold text-[#0a1f3d]">
            {totalDone} / {totalItems} items reviewed
          </p>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#EFE0BC] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-[#8a7a5c]">
          Tick items off as you drill through the CIB, AWM, Fundamentals, Technical, and Behavioural
          modules — progress is saved locally in this browser.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {modules
          .filter((m) => m.slug)
          .map((m) => {
            const Icon = icons[m.slug] ?? BookOpen;
            const ids = moduleIdMap[m.slug];
            const pct = ids ? Math.round((count(ids) / ids.length) * 100) : null;
            return (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                className="group rounded-2xl border border-[#e0cd9e] bg-[#FBF3DE] p-5 hover:border-amber-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0a1f3d]/5 text-[#0a1f3d]">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-wide text-amber-600 uppercase">
                        Part {m.number.replace(/^0/, "")}
                      </p>
                      <h3 className="text-base font-semibold text-[#0a1f3d]">{m.short}</h3>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-slate-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all mt-1"
                  />
                </div>
                <p className="mt-3 text-sm text-[#6b5a3f] leading-relaxed">{m.description}</p>
                {pct !== null && (
                  <div className="mt-3 h-1.5 w-full rounded-full bg-[#EFE0BC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                )}
              </Link>
            );
          })}
      </div>
    </div>
  );
}
