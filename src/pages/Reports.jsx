import { FileText, Download, Calendar, TrendingUp, Lock } from "lucide-react";
import { transactions, monthlyData, budgetCategories } from "../data/mockData";
import { formatCurrency } from "../lib/utils";
import { useRole } from "../context/RoleContext";
import RoleBanner from "../components/RoleBanner";

const months = ["October 2025","November 2025","December 2025","January 2026","February 2026","March 2026"];

export default function Reports() {
  const { can } = useRole();
  const totalIncome   = transactions.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const totalExpenses = transactions.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
  const net           = totalIncome-totalExpenses;

  function ExportButton({label="Export"}){
    if(can("export")) return (
      <button className="flex items-center gap-1.5 text-xs text-primary font-medium px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
        <Download size={12}/>{label}
      </button>
    );
    return (
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium px-3 py-1.5 rounded-lg bg-muted/50 border border-border cursor-not-allowed" title="Admin access required">
        <Lock size={12}/>{label}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">{can("export")?"Downloadable financial summaries":"Financial summaries — export requires Admin role"}</p>
      </div>
      <RoleBanner/>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">All-Time Income</p>
          <p className="text-2xl font-bold text-green-500">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">All-Time Expenses</p>
          <p className="text-2xl font-bold text-red-500">{formatCurrency(totalExpenses)}</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Net Position</p>
          <p className={`text-2xl font-bold ${net>=0?"text-primary":"text-red-500"}`}>{formatCurrency(net)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center gap-2">
            <Calendar size={16} className="text-primary"/>
            <h2 className="font-semibold text-foreground">Monthly Reports</h2>
          </div>
          <div className="divide-y divide-border">
            {months.map((month,i)=>{
              const d=monthlyData[i]||{income:0,expenses:0};
              return (
                <div key={month} className="flex items-center justify-between px-5 py-4 hover:bg-muted/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"><FileText size={14} className="text-primary"/></div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{month}</p>
                      <p className="text-xs text-muted-foreground">Income: {formatCurrency(d.income)} · Expenses: {formatCurrency(d.expenses)}</p>
                    </div>
                  </div>
                  <ExportButton/>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center gap-2">
              <TrendingUp size={16} className="text-primary"/>
              <h2 className="font-semibold text-foreground">Tax Summary 2025</h2>
            </div>
            <div className="p-5 space-y-3">
              {[
                {label:"Total Gross Income",     value:formatCurrency(52300), color:"text-green-500"},
                {label:"Investment Gains",        value:formatCurrency(2140),  color:"text-green-500"},
                {label:"Freelance Income",        value:formatCurrency(8200),  color:"text-green-500"},
                {label:"Estimated Tax Liability", value:formatCurrency(14250), color:"text-red-500"},
                {label:"Deductions Claimed",      value:formatCurrency(13850), color:"text-primary"},
              ].map(item=>(
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className={`text-sm font-semibold ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
            <div className="px-5 pb-4"><ExportButton label="Export Full Tax Report"/></div>
          </div>

          <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-border"><h2 className="font-semibold text-foreground">Budget vs Actual</h2></div>
            <div className="p-5 space-y-2">
              {budgetCategories.slice(0,5).map(cat=>{
                const diff=cat.budgeted-cat.spent;
                return (
                  <div key={cat.name} className="flex items-center justify-between text-sm py-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{background:cat.color}}/><span className="font-medium">{cat.name}</span>
                    </div>
                    <span className={diff<0?"text-red-500 font-semibold":"text-green-500 font-semibold"}>
                      {diff<0?"-":"+"}{formatCurrency(Math.abs(diff))}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="px-5 pb-4"><ExportButton label="Export Budget Report"/></div>
          </div>
        </div>
      </div>
    </div>
  );
}
