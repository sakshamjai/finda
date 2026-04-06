import { TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { portfolio, netWorthHistory } from "../data/mockData";
import { formatCurrency, formatPercent } from "../lib/utils";
import RoleBanner from "../components/RoleBanner";

const COLORS   = ["#0ea5e9","#22c55e","#f59e0b","#a855f7","#ec4899","#64748b"];
const totalVal  = portfolio.reduce((s,p)=>s+p.value,0);
const withAlloc = portfolio.map(p=>({...p,allocation:(p.value/totalVal)*100}));
const pieData   = withAlloc.map(p=>({name:p.ticker,value:p.value}));

export default function Portfolio() {
  const dayChange    = portfolio.reduce((s,p)=>s+p.change*p.shares,0);
  const dayChangePct = (dayChange/totalVal)*100;
  const best         = portfolio.reduce((b,p)=>p.changePercent>b.changePercent?p:b);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Investment Portfolio</h1>
        <p className="text-sm text-muted-foreground mt-1">All holdings and performance</p>
      </div>
      <RoleBanner/>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Total Value</p>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(totalVal)}</p>
          <p className={`text-xs font-medium mt-1 flex items-center gap-1 ${dayChange>=0?"text-green-500":"text-red-500"}`}>
            {dayChange>=0?<TrendingUp size={12}/>:<TrendingDown size={12}/>}
            {formatCurrency(dayChange,true)} ({formatPercent(dayChangePct,true)}) today
          </p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Holdings</p>
          <p className="text-2xl font-bold text-foreground">{portfolio.length}</p>
          <p className="text-xs text-muted-foreground mt-1">Stocks & ETFs</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Best Performer</p>
          <p className="text-2xl font-bold text-foreground">{best.ticker}</p>
          <p className="text-xs text-green-500 font-medium mt-1">+{formatPercent(best.changePercent)} today</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Portfolio Value Trend</h2>
          <p className="text-xs text-muted-foreground mb-4">6-month performance</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={netWorthHistory} margin={{top:5,right:5,left:-10,bottom:0}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:"#64748b"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`}/>
              <Tooltip contentStyle={{borderRadius:"8px",fontSize:"12px"}} formatter={v=>[formatCurrency(v),"Portfolio"]}/>
              <Line type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2.5} dot={{r:4,fill:"#0ea5e9"}} activeDot={{r:6}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold text-foreground mb-1">Allocation</h2>
          <p className="text-xs text-muted-foreground mb-3">By holding</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={2} dataKey="value">
                {pieData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
              </Pie>
              <Tooltip contentStyle={{fontSize:"12px",borderRadius:"8px"}} formatter={v=>[formatCurrency(v),""]}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {withAlloc.map((p,i)=>(
              <div key={p.ticker} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:COLORS[i%COLORS.length]}}/><span className="text-muted-foreground font-medium">{p.ticker}</span></div>
                <span className="font-semibold">{p.allocation.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Holdings</h2>
          <p className="text-xs text-muted-foreground">All positions — view only</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["Symbol","Name","Shares","Price","Day Change","Total Value","Allocation"].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {withAlloc.map(p=>(
                <tr key={p.ticker} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-primary">{p.ticker}</td>
                  <td className="px-4 py-3.5 font-medium">{p.name}</td>
                  <td className="px-4 py-3.5 text-muted-foreground">{p.shares}</td>
                  <td className="px-4 py-3.5 font-medium">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-3.5">
                    <div className={`flex items-center gap-1 font-medium ${p.change>=0?"text-green-500":"text-red-500"}`}>
                      {p.change>=0?<TrendingUp size={13}/>:<TrendingDown size={13}/>}
                      {formatCurrency(p.change,true)} ({formatPercent(p.changePercent,true)})
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-semibold">{formatCurrency(p.value)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden" style={{width:"80px"}}>
                        <div className="h-full bg-primary rounded-full" style={{width:`${p.allocation}%`}}/>
                      </div>
                      <span className="text-xs text-muted-foreground">{p.allocation.toFixed(1)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
