"use client";

import { SCHEDULE, SUBJECTS, SubjectCode } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export default function SchedulePage() {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">10-Day Schedule</h1>
        <p className="text-neutral-400 mt-1">Your personalized study plan leading up to endsems.</p>
      </div>

      <div className="space-y-4">
        {SCHEDULE.map((day) => {
          const isToday = day.date === today;
          const daysOffset = getDaysUntil(day.date);
          const isPast = daysOffset < 0;

          return (
            <Card
              key={day.date}
              className={cn(
                "border transition-all duration-200",
                isToday
                  ? "bg-[#161b2e] border-blue-500/40 shadow-[0_0_20px_rgba(55,138,221,0.08)]"
                  : isPast
                  ? "bg-[#0d0d0d] border-neutral-800/50 opacity-60"
                  : "bg-[#111111] border-neutral-800 hover:border-neutral-700"
              )}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-5">
                  {/* Date column */}
                  <div className="shrink-0 text-center w-14">
                    <div
                      className={cn(
                        "text-xs font-semibold",
                        isToday ? "text-blue-400" : isPast ? "text-neutral-600" : "text-neutral-500"
                      )}
                    >
                      {new Date(day.date).toLocaleDateString("en-IN", { weekday: "short" }).toUpperCase()}
                    </div>
                    <div
                      className={cn(
                        "text-2xl font-bold",
                        isToday ? "text-blue-400" : isPast ? "text-neutral-700" : "text-white"
                      )}
                    >
                      {new Date(day.date).getDate()}
                    </div>
                    <div className="text-xs text-neutral-600">
                      {new Date(day.date).toLocaleDateString("en-IN", { month: "short" })}
                    </div>
                    {isToday && (
                      <div className="mt-1 text-[10px] bg-blue-500/20 text-blue-400 rounded px-1 py-0.5 font-semibold">
                        TODAY
                      </div>
                    )}
                    {isPast && (
                      <div className="mt-1 text-[10px] text-neutral-600">DONE</div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className={cn("w-px self-stretch", isToday ? "bg-blue-500/30" : "bg-neutral-800")} />

                  {/* Tasks */}
                  <div className="flex-1 space-y-2">
                    {day.note && (
                      <div className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg px-3 py-1.5 inline-block">
                        📌 {day.note}
                      </div>
                    )}
                    {day.tasks.map((task, i) => {
                      const subj = SUBJECTS[task.subject as SubjectCode];
                      return (
                        <div key={i} className="flex items-start gap-3">
                          <span
                            className="text-[10px] font-bold px-2 py-0.5 rounded-full mt-0.5 shrink-0"
                            style={{
                              backgroundColor: `${subj?.color ?? "#888"}22`,
                              color: subj?.color ?? "#888",
                            }}
                          >
                            {task.subject}
                          </span>
                          <p className={cn("text-sm", isPast ? "text-neutral-600" : "text-neutral-300")}>
                            {task.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
