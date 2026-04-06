import { useState } from "react";
import { budgetCategories as initialBudget } from "../data/mockData";
import { formatCurrency, cn } from "../lib/utils";
import { useRole } from "../context/RoleContext";
import RoleBanner from "../components/RoleBanner";
import { Pencil, Check, X, Lock } from "lucide-react";

export default function Budget() {
  const { can } = useRole();
  const [budget, setBudget] = useState(initialBudget);
  const [editing, setEditing] = useState(null);

  const totalBudgeted = budget.reduce((s,c)=>s+c.budgeted,0);
  const totalSpent    = budget.reduce((s,c)=>s+c.spent,0);
  const overBudget    = budget.filter(c=>c.spent>c.budgeted);
  const overallPct    = Math.round((totalSpent/totalBudgeted)*100);

  function startEdit(cat,field){ if(!can("manage_budget")) return; setEditing({id:cat.id,field,value:String(cat[field])}); }
  function commitEdit(){
    if(!editing) return;
    const num=parseFloat(editing.value);
    if(isNaN(num)||num<0){setEditing(null);return;}
    setBudget(prev=>prev.map(c=>c.id===editing.id?{...c,[editing.field]:num}:c));
    setEditing(null);
  }

  function EditableCell({cat,field}){
    const isEditing=editing?.id===cat.id&&editing?.field===field;
    if(isEditing) return (
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground text-sm">$</span>
        <input autoFocus type="number" min="0" value={editing.value}
          onChange={e=>setEditing(prev=>({...prev,value:e.target.value}))}
          onKeyDown={e=>{if(e.key==="Enter")commitEdit();if(e.key==="Escape")setEditing(null);}}
          className="w-24 px-2 py-1 text-sm border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"/>
        <button onClick={commitEdit}       className="p-1 rounded text-green-500 hover:bg-green-500/10"><Check size={12}/></button>
        <button onClick={()=>setEditing(null)} className="p-1 rounded text-red-500 hover:bg-red-500/10"><X size={12}/></button>
      </div>
    );
    return (
      <div className="flex items-center gap-1.5 group">
        <span className={`text-sm font-semibold ${field==="spent"&&cat.spent>cat.budgeted?"text-red-500":"text-foreground"}`}>{formatCurrency(cat[field])}</span>
        {can("manage_budget")&&<button onClick={()=>startEdit(cat,field)} className="opacity-0 group-hover:opacity-100 p-1 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"><Pencil size={11}/></button>}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Budget Tracker</h1>
          <p className="text-sm text-muted-foreground mt-1">April 2026 — monthly budget overview</p>
        </div>
        {can("manage_budget")?(
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20"><Pencil size={12}/>Click values to edit budgets</div>
        ):(
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-muted-foreground text-xs font-medium"><Lock size={12}/>Budget editing requires Admin role</div>
        )}
      </div>
      <RoleBanner/>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Total Budgeted</p>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(totalBudgeted)}</p>
          <p className="text-xs text-muted-foreground mt-1">Monthly allocation</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Total Spent</p>
          <p className={`text-2xl font-bold ${totalSpent>totalBudgeted?"text-red-500":"text-foreground"}`}>{formatCurrency(totalSpent)}</p>
          <p className="text-xs text-muted-foreground mt-1">{overallPct}% of budget used</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
          <p className="text-xs text-muted-foreground font-medium mb-1">Remaining</p>
          <p className={`text-2xl font-bold ${totalBudgeted-totalSpent<0?"text-red-500":"text-green-500"}`}>{formatCurrency(Math.abs(totalBudgeted-totalSpent))}</p>
          <p className="text-xs text-muted-foreground mt-1">{overBudget.length} categories over budget</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-foreground">Category Breakdown</h2>
            {can("manage_budget")&&<p className="text-xs text-primary mt-0.5">Hover a value and click the pencil icon to edit</p>}
          </div>
          <div className="divide-y divide-border">
            {budget.map(cat=>{
              const pct=Math.min((cat.spent/cat.budgeted)*100,100);
              const isOver=cat.spent>cat.budgeted;
              return (
                <div key={cat.id} className="px-5 py-4">
                  <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{background:cat.color}}/>
                      <span className="text-sm font-medium text-foreground">{cat.name}</span>
                      {isOver&&<span className="text-xs bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded-full font-medium">Over budget</span>}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="text-right"><p className="text-xs text-muted-foreground mb-0.5">Budgeted</p><EditableCell cat={cat} field="budgeted"/></div>
                      <div className="text-muted-foreground text-xs">/</div>
                      <div className="text-right"><p className="text-xs text-muted-foreground mb-0.5">Spent</p><EditableCell cat={cat} field="spent"/></div>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-500" style={{width:`${pct}%`,background:isOver?"#f43f5e":cat.color}}/>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 text-right">{pct.toFixed(0)}% used</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
            <h2 className="font-semibold text-foreground mb-1">Overall Progress</h2>
            <p className="text-xs text-muted-foreground mb-3">{overallPct}% of monthly budget</p>
            <div className="flex items-center justify-center py-2">
              <div style={{position:"relative",width:"9rem",height:"9rem"}}>
                <svg style={{width:"100%",height:"100%",transform:"rotate(-90deg)"}} viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="2.5"/>
                  <circle cx="18" cy="18" r="15.9" fill="none"
                    stroke={overallPct>=100?"#f43f5e":overallPct>=80?"#f59e0b":"#0ea5e9"}
                    strokeWidth="2.5" strokeDasharray={`${Math.min(overallPct,100)} 100`} strokeLinecap="round"/>
                </svg>
                <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                  <span className="text-2xl font-bold text-foreground">{overallPct}%</span>
                  <span className="text-xs text-muted-foreground">used</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
            <h2 className="font-semibold text-foreground mb-3">Over Budget</h2>
            {overBudget.length===0?<p className="text-sm text-green-500 font-medium">All categories on track!</p>:(
              <div className="space-y-3">{overBudget.map(cat=>(
                <div key={cat.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background:cat.color}}/><span className="text-sm font-medium">{cat.name}</span></div>
                  <span className="text-sm text-red-500 font-semibold">+{formatCurrency(cat.spent-cat.budgeted)}</span>
                </div>
              ))}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
