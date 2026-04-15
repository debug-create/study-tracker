"use client";

import { EXAMS, SUBJECTS, SubjectCode } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

const TYPE_CONFIG = {
  exam: { label: "Exam", color: "#D85A30", bg: "#D85A3022" },
  lab: { label: "Lab", color: "#1D9E75", bg: "#1D9E7522" },
  event: { label: "Event", color: "#7F77DD", bg: "#7F77DD22" },
};

export default function ExamsPage() {
  const today = new Date().toISOString().split("T")[0];

  // Separate past and upcoming
  const upcoming = EXAMS.filter((e) => getDaysUntil(e.date) >= 0);
  const past = EXAMS.filter((e) => getDaysUntil(e.date) < 0);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Exam Calendar</h1>
        <p className="text-neutral-400 mt-1">All upcoming exams, lab sessions, and events.</p>
      </div>

      {/* Legend */}
      <div className="flex gap-3 flex-wrap">
        {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
          <span
            key={type}
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: cfg.bg, color: cfg.color }}
          >
            {cfg.label}
          </span>
        ))}
      </div>

      {/* Countdown to endsems */}
      <div className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0d1526] to-[#111111] p-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(55,138,221,0.08),transparent)]" />
        <div className="relative">
          <p className="text-xs uppercase tracking-widest text-blue-400/70 mb-1">Countdown</p>
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-black text-white">{Math.max(0, getDaysUntil("2026-05-05"))}</span>
            <span className="text-xl text-neutral-400">days until Endsems</span>
          </div>
          <p className="text-sm text-neutral-500 mt-2">Endsems begin on May 5, 2026. Make every day count.</p>
        </div>
      </div>

      {/* Upcoming exams */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Upcoming</h2>
        <div className="space-y-3">
          {upcoming.map((exam) => {
            const days = getDaysUntil(exam.date);
            const isToday = days === 0;
            const isTomorrow = days === 1;
            const subj = SUBJECTS[exam.subject as SubjectCode];
            const typeCfg = TYPE_CONFIG[exam.type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.event;

            return (
              <div
                key={exam.id}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border transition-all duration-200",
                  isToday
                    ? "bg-[#1a1200] border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.06)]"
                    : "bg-[#111111] border-neutral-800 hover:border-neutral-700"
                )}
              >
                {/* Date bubble */}
                <div className="shrink-0 text-center w-12">
                  <div className="text-xs text-neutral-600">
                    {new Date(exam.date).toLocaleDateString("en-IN", { month: "short" })}
                  </div>
                  <div
                    className={cn(
                      "text-xl font-bold",
                      isToday ? "text-amber-400" : "text-white"
                    )}
                  >
                    {new Date(exam.date).getDate()}
                  </div>
                  <div className="text-xs text-neutral-600">
                    {new Date(exam.date).toLocaleDateString("en-IN", { weekday: "short" })}
                  </div>
                </div>

                {/* Separator */}
                <div className={cn("w-px h-10 shrink-0", isToday ? "bg-amber-500/30" : "bg-neutral-800")} />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-white">{exam.name}</p>
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: typeCfg.bg, color: typeCfg.color }}
                    >
                      {typeCfg.label.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-0.5" style={{ color: subj?.color }}>
                    {subj?.name ?? exam.subject}
                  </p>
                </div>

                {/* Days badge */}
                <Badge
                  variant="outline"
                  className={cn(
                    "shrink-0 text-xs font-semibold",
                    isToday
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-400"
                      : isTomorrow
                      ? "border-orange-500/30 bg-orange-500/10 text-orange-400"
                      : "border-neutral-700 text-neutral-400"
                  )}
                >
                  {isToday ? "TODAY!" : isTomorrow ? "Tomorrow" : `${days}d away`}
                </Badge>
              </div>
            );
          })}
        </div>
      </div>

      {/* Past exams */}
      {past.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-neutral-600 mb-4">Past</h2>
          <div className="space-y-2">
            {past.reverse().map((exam) => {
              const typeCfg = TYPE_CONFIG[exam.type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.event;
              const subj = SUBJECTS[exam.subject as SubjectCode];
              return (
                <div
                  key={exam.id}
                  className="flex items-center gap-4 p-3 rounded-xl border border-neutral-800/40 bg-[#0d0d0d] opacity-50"
                >
                  <div className="shrink-0 text-center w-12">
                    <div className="text-xs text-neutral-700">
                      {new Date(exam.date).toLocaleDateString("en-IN", { month: "short" })}
                    </div>
                    <div className="text-lg font-bold text-neutral-700">
                      {new Date(exam.date).getDate()}
                    </div>
                  </div>
                  <div className="w-px h-8 shrink-0 bg-neutral-800" />
                  <div className="flex-1">
                    <p className="text-sm text-neutral-600 line-through">{exam.name}</p>
                    <p className="text-xs text-neutral-700">{subj?.code}</p>
                  </div>
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded opacity-50"
                    style={{ backgroundColor: typeCfg.bg, color: typeCfg.color }}
                  >
                    DONE
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
