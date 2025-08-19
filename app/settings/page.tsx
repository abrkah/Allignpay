import React from "react";
import DashboardLayout from "@/componens/layout/dashboardLayout";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
      <p className="mt-2 text-gray-600">
        Configure your account and application preferences here.
      </p>
    </DashboardLayout>
  );
}
