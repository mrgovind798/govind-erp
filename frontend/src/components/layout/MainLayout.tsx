"use client";

import { ReactNode } from "react";
import Header from "./Header";
import AppSidebar from "./AppSidebar";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-950">

      {/* Sidebar */}
      <AppSidebar />

      {/* Right Section */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>

      </div>

    </div>
  );
}