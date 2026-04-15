import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { NotificationManager } from "@/components/NotificationManager";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "MIT Study Tracker",
  description:
    "Track your BTech Data Science study progress, modules, and exam schedule.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="antialiased bg-[#0a0a0a] text-neutral-100 min-h-screen font-[family-name:var(--font-sans)]">
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
            <header className="sticky top-0 z-30 flex items-center justify-end px-6 py-3 border-b border-neutral-800 bg-[#0a0a0a]/80 backdrop-blur-sm">
              <NotificationManager />
            </header>
            <main className="flex-1 p-6 md:p-8">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
