"use client";

interface ProgressBarProps {
  percentage: number;
  color: string;
}

export function ProgressBar({ percentage, color }: ProgressBarProps) {
  return (
    <div className="w-full bg-neutral-800 rounded-full h-2.5 overflow-hidden">
      <div
        className="h-2.5 rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${percentage}%`, backgroundColor: color }}
      ></div>
    </div>
  );
}
