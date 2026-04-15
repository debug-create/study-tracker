"use client";

import { Suspense } from "react";
import { useModuleState } from "@/hooks/useModuleState";
import { SUBJECTS, SubjectCode } from "@/lib/data";
import { ProgressBar } from "@/components/ProgressBar";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const SUBJECT_CODES: SubjectCode[] = ["PAO", "DBS", "DAA", "IAI", "OS"];

function ModulesContent() {
  const { subjectsState, toggleModule } = useModuleState();
  const searchParams = useSearchParams();
  const [activeSubject, setActiveSubject] = useState<SubjectCode>("PAO");

  useEffect(() => {
    const s = searchParams.get("subject") as SubjectCode | null;
    if (s && SUBJECT_CODES.includes(s)) {
      setActiveSubject(s);
    }
  }, [searchParams]);

  if (!subjectsState) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-neutral-600 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const currentSubject = subjectsState[activeSubject];
  const done = currentSubject?.modules.filter((m) => m.isDone).length ?? 0;
  const total = currentSubject?.modules.length ?? 0;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <>
      {/* Subject tabs */}
      <div className="flex flex-wrap gap-2">
        {SUBJECT_CODES.map((code) => {
          const subj = subjectsState[code];
          const d = subj?.modules.filter((m) => m.isDone).length ?? 0;
          const t = subj?.modules.length ?? 0;
          const isActive = code === activeSubject;
          return (
            <button
              key={code}
              onClick={() => setActiveSubject(code)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "text-white shadow-md"
                  : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800"
              )}
              style={
                isActive
                  ? {
                      backgroundColor: `${SUBJECTS[code].color}22`,
                      border: `1px solid ${SUBJECTS[code].color}55`,
                      color: SUBJECTS[code].color,
                    }
                  : {}
              }
            >
              <span className="font-bold">{code}</span>
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full",
                  isActive ? "bg-white/10" : "bg-neutral-800"
                )}
              >
                {d}/{t}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subject header */}
      {currentSubject && (
        <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">{currentSubject.name}</h2>
              <p className="text-sm text-neutral-400 mt-0.5">
                {done} of {total} modules completed
              </p>
            </div>
            <span className="text-2xl font-bold" style={{ color: currentSubject.color }}>
              {pct}%
            </span>
          </div>
          <ProgressBar percentage={pct} color={currentSubject.color} />
        </div>
      )}

      {/* Module list */}
      <div className="space-y-3">
        {currentSubject?.modules.map((module, idx) => (
          <div
            key={module.id}
            onClick={() => toggleModule(activeSubject, module.id)}
            className={cn(
              "flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 cursor-pointer group",
              module.isDone
                ? "bg-[#0f1a0f] border-green-900/40 hover:border-green-800/60"
                : "bg-[#111111] border-neutral-800 hover:border-neutral-600"
            )}
          >
            {/* Number */}
            <span className="text-xs text-neutral-600 w-5 text-center shrink-0 font-mono">
              {idx + 1}
            </span>

            {/* Checkmark circle */}
            <div
              className={cn(
                "h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200",
                module.isDone
                  ? "bg-green-500/20 border-green-500"
                  : "border-neutral-600 group-hover:border-neutral-400"
              )}
            >
              {module.isDone && <div className="h-2 w-2 rounded-full bg-green-400" />}
            </div>

            {/* Module info */}
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-sm font-medium transition-colors",
                  module.isDone ? "text-neutral-400 line-through" : "text-white"
                )}
              >
                {module.name}
              </p>
              <p className="text-xs text-neutral-600 mt-0.5">
                {module.completedTopics}/{module.totalTopics} topics
              </p>
            </div>

            {/* Mini progress + icon */}
            <div className="shrink-0 flex items-center gap-2">
              <div className="w-16 hidden sm:block">
                <ProgressBar
                  percentage={
                    module.totalTopics > 0
                      ? Math.round((module.completedTopics / module.totalTopics) * 100)
                      : 0
                  }
                  color={module.isDone ? "#22c55e" : currentSubject?.color ?? "#888"}
                />
              </div>
              {module.isDone ? (
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
              ) : (
                <Circle className="h-4 w-4 text-neutral-600 shrink-0" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* All done celebration */}
      {pct === 100 && (
        <div className="text-center py-8 border border-green-900/30 rounded-2xl bg-green-500/5">
          <p className="text-2xl mb-1">🎉</p>
          <p className="text-green-400 font-semibold">
            All modules done for {currentSubject?.code}!
          </p>
          <p className="text-neutral-500 text-sm mt-1">
            Pick another subject to continue.
          </p>
        </div>
      )}
    </>
  );
}

export default function ModulesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Module Tracker</h1>
        <p className="text-neutral-400 mt-1">Check off completed modules for each subject.</p>
      </div>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-neutral-600 border-t-white rounded-full animate-spin" />
          </div>
        }
      >
        <ModulesContent />
      </Suspense>
    </div>
  );
}
