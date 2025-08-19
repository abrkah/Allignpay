import React from "react";
import DashboardLayout from "@/componens/layout/dashboardLayout"; 

export default function WeeklyPriorityPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">Weekly Priorities</h1>
      <p className="mt-2 text-gray-600">
        Manage your team's weekly tasks and priorities here.
      </p>
    </DashboardLayout>
  );
}
