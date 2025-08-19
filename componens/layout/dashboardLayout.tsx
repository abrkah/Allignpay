"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Layout, Menu, Button, theme } from "antd";

import {
  DashboardOutlined,
  ReadOutlined,
  FileTextOutlined,
  UserOutlined,
  DollarOutlined,
  SolutionOutlined,
  SettingOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";

import NavBar from "../navBAR/topNavbar"; 

const { Header, Sider, Content } = Layout;

const menuItems = [
  { label: "Dashboard", key: "/dashboard", icon: <DashboardOutlined /> },
  { label: "OKR", key: "/okr-planning", icon: <ReadOutlined /> },
  { label: "Planning", key: "/okr-planning", icon: <ReadOutlined /> },
  {
    label: "Weekly Priorities",
    key: "/weekly-priority",
    icon: <FileTextOutlined />,
  },
  { label: "Employee Info", key: "/employee-info", icon: <UserOutlined /> },
  { label: "Payroll", key: "/payroll", icon: <DollarOutlined /> },
  { label: "My Payroll", key: "/my-payroll", icon: <SolutionOutlined /> },
  { label: "Reports", key: "/reports", icon: <FileTextOutlined /> },
  { label: "Settings", key: "/settings", icon: <SettingOutlined /> },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileCollapsed, setMobileCollapsed] = useState(true);

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMobileCollapsed = () => setMobileCollapsed(!mobileCollapsed);

  const handleLogout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("token");
    window.location.replace("/");
  };

  const siderWidth = 240;
  const collapsedWidth = 80;
  const siderAndHeaderBg = "#1D2635"; 
  const toggleButtonColor = "#4C9AFF";

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        width={siderWidth}
        collapsible={!isMobile}
        collapsed={isMobile ? mobileCollapsed : collapsed}
        trigger={null}
        style={{
          height: "100vh",
          position: "fixed",
          left: 0,
          background: siderAndHeaderBg,
          overflow: "auto",
          zIndex: 1100,
        }}
      >
        <div className="my-2 flex justify-center">
          {(isMobile ? mobileCollapsed : collapsed) ? (
            <img src="/logo1.jpg" alt="Logo" />
          ) : (
            <div className="flex items-center gap-4 px-4">
              <img src="/logo1.jpg" alt="Logo" width={80} height={80} />
              {/* Optional: <p className="text-white text-2xl font-semibold">AlignPay</p> */}
            </div>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          items={menuItems.map((item) => ({
            label: <Link href={item.key}>{item.label}</Link>,
            key: item.key,
            icon: item.icon,
          }))}
          style={{ background: siderAndHeaderBg }}
          onClick={() => {
            if (isMobile) setMobileCollapsed(true);
          }}
        />
      </Sider>

      <Layout
        style={{
          marginLeft: isMobile
            ? mobileCollapsed
              ? 0
              : siderWidth
            : collapsed
            ? collapsedWidth
            : siderWidth,
          transition: "margin-left 0.3s ease",
        }}
      >
        <Header
          style={{
            padding: 8,
            background: siderAndHeaderBg,
            display: "flex",
            alignItems: "center",
            position: "fixed",
            width: isMobile
              ? "100%"
              : collapsed
              ? `calc(100% - ${collapsedWidth}px)`
              : `calc(100% - ${siderWidth}px)`,
            zIndex: 1000,
            top: 0,
            left: isMobile
              ? mobileCollapsed
                ? 0
                : siderWidth
              : collapsed
              ? collapsedWidth
              : siderWidth,
            transition: "left 0.3s ease, width 0.3s ease",
            boxShadow: isMobile ? "none" : "0 2px 8px rgba(0, 0, 0, 0.15)",
          }}
        >
          {isMobile && (
            <Button
              onClick={toggleMobileCollapsed}
              icon={
                mobileCollapsed ? (
                  <MenuOutlined style={{ color: toggleButtonColor }} />
                ) : (
                  <CloseOutlined style={{ color: toggleButtonColor }} />
                )
              }
              type="text"
              style={{ marginRight: 14 }}
            />
          )}
         
          <NavBar page="" handleLogout={handleLogout} />
        </Header>

        <Content
          style={{
            margin: "64px 16px 24px",
            padding: 24,
            minHeight: "100vh",
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
