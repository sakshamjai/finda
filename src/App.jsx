import { useState } from "react";
import { RoleProvider } from "./context/RoleContext";
import Sidebar from "./components/Sidebar";
import RoleSwitcher from "./components/RoleSwitcher";
import Overview from "./pages/Overview";
import Transactions from "./pages/Transactions";
import Portfolio from "./pages/Portfolio";
import Budget from "./pages/Budget";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";

const PAGE_TITLES = {
  overview: "Overview", transactions: "Transactions", portfolio: "Portfolio",
  budget: "Budget", analytics: "Analytics", reports: "Reports",
};

function DashboardContent() {
  const [activeTab, setActiveTab] = useState("overview");

  function renderPage() {
    switch (activeTab) {
      case "overview":     return <Overview />;
      case "transactions": return <Transactions />;
      case "portfolio":    return <Portfolio />;
      case "budget":       return <Budget />;
      case "analytics":    return <Analytics />;
      case "reports":      return <Reports />;
      default:             return <Overview />;
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0 bg-white/80 backdrop-blur-sm">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">{PAGE_TITLES[activeTab]}</h2>
            <p className="text-sm text-muted-foreground mt-0.5">FinanceOS · Personal Finance Dashboard</p>
          </div>
          <RoleSwitcher />
        </header>
        <main className="flex-1 overflow-y-auto scrollbar-thin bg-background">
          <div className="max-w-7xl mx-auto px-6 py-8">{renderPage()}</div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RoleProvider>
      <DashboardContent />
    </RoleProvider>
  );
}
