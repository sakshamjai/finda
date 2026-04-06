import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";
import { monthlyData, spendingByCategory } from "../data/mockData";
import { formatCurrency } from "../lib/utils";
import RoleBanner from "../components/RoleBanner";

const savingsRateData = monthlyData.map(m=>({...m,rate:Math.round((m.savings/m.income)*100)}));
const radarData = [
  {subject:"Housing",score:92},{subject:"Groceries",score:78},{subject:"Dining",score:54},
  {subject:"Transport",score:71},{subject:"Health",score:99},{subject:"Savings",score:65},
];

export default function Analytics() {
  const avgIncome      = Math.round(monthlyData.reduce((s,m)=>s+m.income,0)/monthlyData.length);
  const avgExpenses    = Math.round(monthlyData.reduce((s,m)=>s+m.expenses,0)/monthlyData.length);
  const avgSavings     = Math.round(monthlyData.reduce((s,m)=>s+m.savings,0)/monthlyData.length);
  const avgSavingsRate = Math.round(monthlyData.reduce((s,m)=>s+(m.savings/m.income)*100,0)/monthlyData.length);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Financial insights and trends</p>
      </div>
      <RoleBanner/>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          {label:"Avg Monthly Income",  value:formatCurrency(avgIncome),   color:"text-green-500"},
          {label:"Avg Monthly Expenses",value:formatCurrency(avgExpenses), color:"text-red-500"},
          {label:"Avg Monthly Savings", value:formatCurrency(avgSavings),  color:"text-primary"},
          {label:"Avg Savings Rate",    value:`${avgSavingsRate}%`,        color:"text-purple-500"},
        ].map(item=>(
          <div key={item.label} className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
            <p className="text-xs text-muted-foreground font-medium">{item.label}</p>
            <p className={`text-xl font-bold mt-1 ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Monthly Savings Rate</h2>
          <p className="text-xs text-muted-foreground mb-4">% of income saved each month</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={savingsRateData} margin={{top:5,right:5,left:-15,bottom:0}}>
              <defs>
                <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`}/>
              <Tooltip contentStyle={{borderRadius:"8px",fontSize:"12px"}} formatter={v=>[`${v}%`,"Savings Rate"]}/>
              <Area type="monotone" dataKey="rate" stroke="#22c55e" strokeWidth={2} fill="url(#savGrad)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Income vs Expenses Trend</h2>
          <p className="text-xs text-muted-foreground mb-4">7-month comparison</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData} margin={{top:5,right:5,left:-15,bottom:0}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
              <Tooltip contentStyle={{borderRadius:"8px",fontSize:"12px"}} formatter={v=>[formatCurrency(v),""]}/>
              <Legend wrapperStyle={{fontSize:"12px"}}/>
              <Line type="monotone" dataKey="income"   name="Income"   stroke="#22c55e" strokeWidth={2} dot={{r:3}}/>
              <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#f43f5e" strokeWidth={2} dot={{r:3}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Spending by Category</h2>
          <p className="text-xs text-muted-foreground mb-4">All-time distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={spendingByCategory} layout="vertical" margin={{top:0,right:10,left:20,bottom:0}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false}/>
              <XAxis type="number" tick={{fontSize:10,fill:"#64748b"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v}`}/>
              <YAxis type="category" dataKey="name" tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false} width={80}/>
              <Tooltip contentStyle={{borderRadius:"8px",fontSize:"12px"}} formatter={v=>[formatCurrency(v),"Spent"]}/>
              <Bar dataKey="amount" radius={[0,4,4,0]} maxBarSize={16} fill="#0ea5e9"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Financial Health Score</h2>
          <p className="text-xs text-muted-foreground mb-4">Budget adherence by category</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
              <PolarGrid stroke="#e2e8f0"/>
              <PolarAngleAxis dataKey="subject" tick={{fontSize:11,fill:"#64748b"}}/>
              <Radar name="Score" dataKey="score" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} strokeWidth={2}/>
              <Tooltip contentStyle={{borderRadius:"8px",fontSize:"12px"}} formatter={v=>[`${v}/100`,"Score"]}/>
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
