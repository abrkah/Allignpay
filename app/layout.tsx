// ❌ Do NOT add "use client"
import "./globals.css";
import React from "react";

export const metadata = {
  title: "AlignPay",
  description: "SaaS Payroll and OKR Management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
