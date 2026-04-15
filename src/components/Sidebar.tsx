"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, CalendarDays, BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Modules", href: "/modules", icon: BookOpen },
  { name: "Exams", href: "/exams", icon: CalendarDays },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="md:hidden flex items-center justify-between p-4 border-b border-neutral-800 bg-[#0a0a0a]">
        <span className="font-semibold text-white tracking-wide">Tracker</span>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <nav
        className={`${
          isOpen ? "block" : "hidden"
        } md:block w-full md:w-64 bg-[#111111] border-r border-neutral-800 h-screen fixed md:sticky top-0 left-0 z-50`}
      >
        <div className="p-6 hidden md:block">
          <Link href="/" className="font-bold text-xl tracking-tighter text-white">
            Tracker.
          </Link>
        </div>
        <ul className="flex flex-col gap-2 p-4 md:p-6 mt-4 md:mt-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-neutral-800 text-white font-medium"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
