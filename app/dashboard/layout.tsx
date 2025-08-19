// app/dashboard/layout.tsx
import DashboardLayout from "@/componens/layout/dashboardLayout"; 

export default function DashboardPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
