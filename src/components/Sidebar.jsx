import { useState } from "react";
import { LayoutDashboard, CreditCard, TrendingUp, PiggyBank, BarChart3, FileText, Bell, Settings, ChevronLeft, ChevronRight, DollarSign } from "lucide-react";
import { cn } from "../lib/utils";
import { useRole } from "../context/RoleContext";

const navItems = [
  { id: "overview",     label: "Overview",     icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: CreditCard       },
  { id: "portfolio",    label: "Portfolio",    icon: TrendingUp       },
  { id: "budget",       label: "Budget",       icon: PiggyBank        },
  { id: "analytics",    label: "Analytics",    icon: BarChart3        },
  { id: "reports",      label: "Reports",      icon: FileText         },
];

export default function Sidebar({ activeTab, onTabChange }) {
  const [collapsed, setCollapsed] = useState(false);
  const { role, ROLE_META } = useRole();
  const meta = ROLE_META[role];

  return (
    <aside className={cn(
      "flex flex-col border-r transition-all duration-300 h-screen sticky top-0 shrink-0",
      collapsed ? "w-16" : "w-60"
    )} style={{ borderColor: "hsl(var(--sidebar-border))", background: "hsl(var(--sidebar))", color: "hsl(var(--sidebar-foreground))" }}>
      
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <DollarSign size={16} strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div className="sidebar-logo-text">
            <p className="brand-name">FinanceOS</p>
            <p className="brand-subtitle">Personal Finance</p>
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="sidebar-toggle"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Role Badge */}
      {!collapsed && (
        <div className="sidebar-role-badge">
          <div className="sidebar-role-badge-content">
            <span className="icon">{meta.icon}</span>
            <div>
              <p className="sidebar-role-label">{meta.label}</p>
              <p className="sidebar-role-desc">{meta.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button 
              key={item.id} 
              onClick={() => onTabChange(item.id)} 
              title={collapsed ? item.label : undefined}
              className={cn("sidebar-nav-item", isActive && "active")}
            >
              <Icon size={17} className="sidebar-nav-icon" />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="sidebar-footer-button">
          <Bell size={17} className="sidebar-nav-icon" />
          {!collapsed && <span>Notifications</span>}
        </button>
        <button className="sidebar-footer-button">
          <Settings size={17} className="sidebar-nav-icon" />
          {!collapsed && <span>Settings</span>}
        </button>
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">JD</div>
          {!collapsed && (
            <div className="sidebar-user-info">
              <p className="sidebar-user-name">John Doe</p>
              <p className="sidebar-user-email">john@email.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
