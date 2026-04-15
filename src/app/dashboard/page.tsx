"use client";

import { useModuleState } from "@/hooks/useModuleState";
import { EXAMS, SCHEDULE, SUBJECTS, SubjectCode } from "@/lib/data";
import { ProgressBar } from "@/components/ProgressBar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, Clock } from "lucide-react";

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

const SUBJECT_CODES: SubjectCode[] = ["PAO", "DBS", "DAA", "IAI", "OS"];

export default function DashboardPage() {
  const { subjectsState } = useModuleState();

  if (!subjectsState) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-neutral-600 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  // Compute overall stats
  const allModules = SUBJECT_CODES.flatMap((c) => subjectsState[c]?.modules ?? []);
  const totalModules = allModules.length;
  const doneModules = allModules.filter((m) => m.isDone).length;
  const overallPct = totalModules > 0 ? Math.round((doneModules / totalModules) * 100) : 0;
  const totalTopics = allModules.reduce((s, m) => s + m.totalTopics, 0);
  const completedTopics = allModules.reduce((s, m) => s + m.completedTopics, 0);

  // Today's schedule
  const todayStr = new Date().toISOString().split("T")[0];
  const todaySchedule = SCHEDULE.find((d) => d.date === todayStr);

  // Upcoming exams (next 14 days)
  const upcomingExams = EXAMS.filter((e) => {
    const d = getDaysUntil(e.date);
    return d >= 0 && d <= 14;
  }).slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-neutral-400 mt-1">
          {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Overall Progress"
          value={`${overallPct}%`}
          sub={`${doneModules}/${totalModules} modules done`}
          accent="#378ADD"
        />
        <StatCard
          label="Topics Covered"
          value={`${completedTopics}`}
          sub={`of ${totalTopics} total topics`}
          accent="#1D9E75"
        />
        <StatCard
          label="Subjects"
          value="5"
          sub="PAO · DBS · DAA · IAI · OS"
          accent="#7F77DD"
        />
        <StatCard
          label="Days to Endsems"
          value={`${Math.max(0, getDaysUntil("2026-05-05"))}`}
          sub="Endsems start May 5"
          accent="#D85A30"
        />
      </div>

      {/* Overall progress bar */}
      <Card className="bg-[#111111] border-neutral-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-neutral-400 uppercase tracking-widest">
            Overall Completion
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white font-semibold">{overallPct}% Complete</span>
            <span className="text-neutral-400">{doneModules} / {totalModules} modules</span>
          </div>
          <ProgressBar percentage={overallPct} color="#378ADD" />
        </CardContent>
      </Card>

      {/* Subject Cards grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Subjects</h2>
          <Link href="/modules" className="text-sm text-neutral-400 hover:text-white flex items-center gap-1 transition-colors">
            View all modules <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECT_CODES.map((code) => {
            const subj = subjectsState[code];
            if (!subj) return null;
            const done = subj.modules.filter((m) => m.isDone).length;
            const total = subj.modules.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <Link key={code} href={`/modules?subject=${code}`}>
                <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4 hover:border-neutral-600 transition-all duration-200 group cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-bold tracking-widest px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${subj.color}22`, color: subj.color }}
                    >
                      {code}
                    </span>
                    <span className="text-neutral-400 text-sm">{done}/{total}</span>
                  </div>
                  <p className="text-white font-medium text-sm mb-3 line-clamp-1">{subj.name}</p>
                  <ProgressBar percentage={pct} color={subj.color} />
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-neutral-500">{pct}% done</span>
                    <ArrowRight className="h-3 w-3 text-neutral-600 group-hover:text-neutral-300 transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom two-col */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's tasks */}
        <Card className="bg-[#111111] border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-neutral-400" />
              Today&apos;s Plan
            </CardTitle>
            <Link href="/schedule" className="text-xs text-neutral-500 hover:text-white transition-colors">
              Full schedule →
            </Link>
          </CardHeader>
          <CardContent>
            {todaySchedule ? (
              <div className="space-y-3">
                {todaySchedule.note && (
                  <div className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg px-3 py-2">
                    📌 {todaySchedule.note}
                  </div>
                )}
                {todaySchedule.tasks.map((task, i) => {
                  const subj = SUBJECTS[task.subject as SubjectCode];
                  return (
                    <div key={i} className="flex items-start gap-3 py-2 border-b border-neutral-800/60 last:border-0">
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5 shrink-0"
                        style={{ backgroundColor: `${subj?.color}22`, color: subj?.color }}
                      >
                        {task.subject}
                      </span>
                      <p className="text-sm text-neutral-300">{task.desc}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-neutral-500 text-sm">No tasks scheduled for today.</p>
            )}
          </CardContent>
        </Card>

        {/* Upcoming exams */}
        <Card className="bg-[#111111] border-neutral-800">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold text-white flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-neutral-400" />
              Upcoming
            </CardTitle>
            <Link href="/exams" className="text-xs text-neutral-500 hover:text-white transition-colors">
              Full calendar →
            </Link>
          </CardHeader>
          <CardContent>
            {upcomingExams.length > 0 ? (
              <div className="space-y-3">
                {upcomingExams.map((exam) => {
                  const days = getDaysUntil(exam.date);
                  const subj = SUBJECTS[exam.subject as SubjectCode];
                  const typeColor =
                    exam.type === "exam" ? "#D85A30" :
                    exam.type === "lab" ? "#1D9E75" : "#7F77DD";
                  return (
                    <div key={exam.id} className="flex items-center justify-between py-2 border-b border-neutral-800/60 last:border-0">
                      <div className="flex items-center gap-3">
                        <span
                          className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: `${typeColor}22`, color: typeColor }}
                        >
                          {exam.type.toUpperCase()}
                        </span>
                        <div>
                          <p className="text-sm text-white">{exam.name}</p>
                          <p className="text-xs text-neutral-500">{new Date(exam.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}</p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs border-neutral-700 ${days === 0 ? "text-red-400 border-red-500/30 bg-red-500/10" : days === 1 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" : "text-neutral-400"}`}
                      >
                        {days === 0 ? "Today!" : days === 1 ? "Tomorrow" : `${days}d`}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-neutral-500 text-sm">No upcoming events in the next 14 days.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent: string }) {
  return (
    <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4">
      <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-bold text-white" style={{ color: accent }}>{value}</p>
      <p className="text-xs text-neutral-500 mt-1">{sub}</p>
    </div>
  );
}
