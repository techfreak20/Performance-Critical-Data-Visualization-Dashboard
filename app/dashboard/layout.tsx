// import React from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}


export default function DashboardLayout({ children } : DashboardLayoutProps) {
  return (
    <section>
      <header className="w-full bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Performance Dashboard</h1>
      </header>
      <main>{children}</main>
    </section>
  );
}