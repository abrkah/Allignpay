import React from "react";
import DashboardLayout from "@/componens/layout/dashboardLayout"; 

export default function EmployeeInfoPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">Employee Information</h1>
      <p className="mt-2 text-gray-600">
        View and manage employee details here.
      </p>
    </DashboardLayout>
  );
}
