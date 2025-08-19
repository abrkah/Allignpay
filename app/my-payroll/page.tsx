import React from "react";
import DashboardLayout from "@/componens/layout/dashboardLayout"; 

export default function MyPayrollPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">My Payroll</h1>
      <p className="mt-2 text-gray-600">
        View and manage your personal payroll details.
      </p>
    </DashboardLayout>
  );
}
