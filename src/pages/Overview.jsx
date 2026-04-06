import { DollarSign, TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import StatCard from "../components/StatCard";
import RoleBanner from "../components/RoleBanner";
import { formatCurrency, formatDate } from "../lib/utils";
import { transactions, monthlyData, spendingByCategory, accounts, netWorthHistory } from "../data/mockData";

export default function Overview() {
  const totalIncome   = transactions.filter(t => t.type==="income"  && t.date.startsWith("2026-04")).reduce((s,t)=>s+t.amount,0);
  const totalExpenses = transactions.filter(t => t.type==="expense" && t.date.startsWith("2026-04")).reduce((s,t)=>s+t.amount,0);
  const netWorth      = accounts.reduce((s,a)=>s+a.balance,0);
  const recentTxns    = transactions.slice(0,6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Financial Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">April 2026 — updated today</p>
      </div>
      <RoleBanner />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Net Worth"        value={formatCurrency(netWorth)}                     change="+$2,154 (3.8%)" changePositive icon={DollarSign}  iconColor="text-primary" />
        <StatCard title="Monthly Income"   value={formatCurrency(totalIncome)}                  change="-2.1%"          changePositive={false} icon={TrendingUp}   iconColor="text-green-500" />
        <StatCard title="Monthly Expenses" value={formatCurrency(totalExpenses)}                change="-8.3%"          changePositive icon={TrendingDown} iconColor="text-red-500" />
        <StatCard title="Monthly Savings"  value={formatCurrency(totalIncome-totalExpenses)} subtitle="Savings rate: 69.1%" change="+12.4%" changePositive icon={Wallet} iconColor="text-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-foreground">Net Worth Trend</h2>
              <p className="text-xs text-muted-foreground">Last 7 months</p>
            </div>
            <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">+8.2% YTD</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={netWorthHistory} margin={{top:5,right:5,left:-10,bottom:0}}>
              <defs>
                <linearGradient id="nwGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#0ea5e9" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
              <Tooltip contentStyle={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:"8px",fontSize:"12px"}} formatter={v=>[formatCurrency(v),"Net Worth"]}/>
              <Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2} fill="url(#nwGrad)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Spending Breakdown</h2>
          <p className="text-xs text-muted-foreground mb-3">April 2026</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={spendingByCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={2} dataKey="amount">
                {spendingByCategory.map((e,i)=><Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip contentStyle={{fontSize:"12px",borderRadius:"8px"}} formatter={v=>[formatCurrency(v),""]}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {spendingByCategory.slice(0,5).map(cat=>(
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{background:cat.color}}/>
                  <span className="text-muted-foreground">{cat.name}</span>
                </div>
                <span className="font-medium">{formatCurrency(cat.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Income vs Expenses</h2>
          <p className="text-xs text-muted-foreground mb-4">Monthly comparison</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData} margin={{top:5,right:5,left:-10,bottom:0}} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
              <Tooltip contentStyle={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:"8px",fontSize:"12px"}} formatter={v=>[formatCurrency(v),""]}/>
              <Bar dataKey="income"   name="Income"   fill="#22c55e" radius={[4,4,0,0]} maxBarSize={36}/>
              <Bar dataKey="expenses" name="Expenses" fill="#f43f5e" radius={[4,4,0,0]} maxBarSize={36}/>
              <Bar dataKey="savings"  name="Savings"  fill="#0ea5e9" radius={[4,4,0,0]} maxBarSize={36}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Accounts</h2>
          <p className="text-xs text-muted-foreground mb-4">All linked accounts</p>
          <div className="space-y-3">
            {accounts.map(acc=>(
              <div key={acc.name} className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-foreground">{acc.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{acc.type}</p>
                </div>
                <p className={`text-sm font-bold ${acc.balance<0?"text-red-500":"text-foreground"}`}>{formatCurrency(acc.balance)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Recent Transactions</h2>
          <p className="text-xs text-muted-foreground">Last 6 transactions</p>
        </div>
        <div className="divide-y divide-border">
          {recentTxns.map(txn=>(
            <div key={txn.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-muted/20 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${txn.type==="income"?"bg-green-500/10":"bg-red-500/10"}`}>
                  {txn.type==="income"?<ArrowDownRight size={14} className="text-green-500"/>:<ArrowUpRight size={14} className="text-red-500"/>}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{txn.description}</p>
                  <p className="text-xs text-muted-foreground">{txn.category} · {formatDate(txn.date)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${txn.type==="income"?"text-green-500":"text-foreground"}`}>
                  {txn.type==="income"?"+":"-"}{formatCurrency(txn.amount)}
                </p>
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${txn.status==="completed"?"bg-green-500/10 text-green-600":txn.status==="pending"?"bg-amber-500/10 text-amber-600":"bg-red-500/10 text-red-500"}`}>
                  {txn.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
