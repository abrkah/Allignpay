import React from "react";
import DashboardLayout from "@/componens/layout/dashboardLayout"; 

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
      <p className="mt-2 text-gray-600">
        Access and generate your team’s reports and analytics.
      </p>
    </DashboardLayout>
  );
}
