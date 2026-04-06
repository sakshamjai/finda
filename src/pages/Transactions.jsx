import { useState, useMemo } from "react";
import { Search, Filter, ArrowUpRight, ArrowDownRight, ChevronUp, ChevronDown, Plus, Pencil, Trash2, Lock } from "lucide-react";
import { transactions as initialTransactions } from "../data/mockData";
import { formatCurrency, formatDate, cn } from "../lib/utils";
import { useRole } from "../context/RoleContext";
import TransactionModal from "../components/TransactionModal";
import RoleBanner from "../components/RoleBanner";

const CATEGORIES  = ["All",...Array.from(new Set(initialTransactions.map(t=>t.category)))];
const STATUS_OPTS = ["All","completed","pending","failed"];
const TYPE_OPTS   = ["All","income","expense"];

export default function Transactions() {
  const { can, role } = useRole();
  const [data,     setData]     = useState(initialTransactions);
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");
  const [status,   setStatus]   = useState("All");
  const [type,     setType]     = useState("All");
  const [sortKey,  setSortKey]  = useState("date");
  const [sortDir,  setSortDir]  = useState("desc");
  const [modal,    setModal]    = useState(null);

  const filtered = useMemo(()=>{
    let list=[...data];
    if(search)             list=list.filter(t=>t.description.toLowerCase().includes(search.toLowerCase())||t.category.toLowerCase().includes(search.toLowerCase()));
    if(category!=="All")   list=list.filter(t=>t.category===category);
    if(status!=="All")     list=list.filter(t=>t.status===status);
    if(type!=="All")       list=list.filter(t=>t.type===type);
    list.sort((a,b)=>{
      const av=sortKey==="amount"?a.amount*(a.type==="expense"?-1:1):a[sortKey];
      const bv=sortKey==="amount"?b.amount*(b.type==="expense"?-1:1):b[sortKey];
      if(av<bv) return sortDir==="asc"?-1:1;
      if(av>bv) return sortDir==="asc"?1:-1;
      return 0;
    });
    return list;
  },[data,search,category,status,type,sortKey,sortDir]);

  const totalIncome   = filtered.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const totalExpenses = filtered.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);

  function toggleSort(key){
    if(sortKey===key) setSortDir(d=>d==="asc"?"desc":"asc");
    else{setSortKey(key);setSortDir("desc");}
  }
  function SortIcon({k}){
    if(sortKey!==k) return <ChevronUp size={12} className="text-muted-foreground/40"/>;
    return sortDir==="asc"?<ChevronUp size={12} className="text-primary"/>:<ChevronDown size={12} className="text-primary"/>;
  }
  function handleSave(txn){
    if(modal.mode==="add") setData(prev=>[txn,...prev]);
    else setData(prev=>prev.map(t=>t.id===txn.id?txn:t));
    setModal(null);
  }
  function handleDelete(id){
    if(window.confirm("Delete this transaction?")) setData(prev=>prev.filter(t=>t.id!==id));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
          <p className="text-sm text-muted-foreground mt-1">All account activity</p>
        </div>
        {can("add")?(
          <button onClick={()=>setModal({mode:"add"})} className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors shadow-sm">
            <Plus size={15}/>Add Transaction
          </button>
        ):(
          <div className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-border text-muted-foreground bg-muted/40">
            <Lock size={14}/>{role==="viewer"?"View Only":"No Add Access"}
          </div>
        )}
      </div>
      <RoleBanner/>
      <div className="grid grid-cols-3 gap-4">
        {[
          {label:"Total Income",   value:totalIncome,             color:"text-green-500", bg:"bg-green-500/10"},
          {label:"Total Expenses", value:totalExpenses,           color:"text-red-500",   bg:"bg-red-500/10"},
          {label:"Net",            value:totalIncome-totalExpenses, color:totalIncome-totalExpenses>=0?"text-green-500":"text-red-500", bg:totalIncome-totalExpenses>=0?"bg-green-500/10":"bg-red-500/10"},
        ].map(item=>(
          <div key={item.label} className={`${item.bg} rounded-xl p-4`}>
            <p className="text-xs text-muted-foreground font-medium">{item.label}</p>
            <p className={`text-xl font-bold mt-1 ${item.color}`}>{formatCurrency(item.value)}</p>
          </div>
        ))}
      </div>
      <div className="bg-card border border-card-border rounded-xl shadow-sm">
        <div className="p-4 border-b border-border flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[180px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <input type="search" placeholder="Search transactions..." value={search} onChange={e=>setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm bg-muted/50 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"/>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={14} className="text-muted-foreground shrink-0"/>
            <select value={type}     onChange={e=>setType(e.target.value)}     className="text-sm bg-muted/50 border border-input rounded-lg px-2.5 py-2 focus:outline-none">
              {TYPE_OPTS.map(o=><option key={o} value={o}>{o==="All"?"All Types":o.charAt(0).toUpperCase()+o.slice(1)}</option>)}
            </select>
            <select value={category} onChange={e=>setCategory(e.target.value)} className="text-sm bg-muted/50 border border-input rounded-lg px-2.5 py-2 focus:outline-none">
              {CATEGORIES.map(c=><option key={c} value={c}>{c==="All"?"All Categories":c}</option>)}
            </select>
            <select value={status}   onChange={e=>setStatus(e.target.value)}   className="text-sm bg-muted/50 border border-input rounded-lg px-2.5 py-2 focus:outline-none">
              {STATUS_OPTS.map(s=><option key={s} value={s}>{s==="All"?"All Status":s.charAt(0).toUpperCase()+s.slice(1)}</option>)}
            </select>
          </div>
          <span className="text-xs text-muted-foreground ml-auto">{filtered.length} results</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {[["date","Date"],["description","Description"],["category","Category"],["amount","Amount"]].map(([key,label])=>(
                  <th key={key} onClick={()=>toggleSort(key)} className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground select-none">
                    <div className="flex items-center gap-1">{label}<SortIcon k={key}/></div>
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Account</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
                {(can("edit")||can("delete"))&&<th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length===0&&<tr><td colSpan={7} className="px-4 py-10 text-center text-muted-foreground text-sm">No transactions found</td></tr>}
              {filtered.map(txn=>(
                <tr key={txn.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">{formatDate(txn.date)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-7 h-7 rounded-full flex items-center justify-center shrink-0",txn.type==="income"?"bg-green-500/10":"bg-red-500/10")}>
                        {txn.type==="income"?<ArrowDownRight size={13} className="text-green-500"/>:<ArrowUpRight size={13} className="text-red-500"/>}
                      </div>
                      <span className="font-medium text-foreground">{txn.description}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full font-medium">{txn.category}</span>
                  </td>
                  <td className={cn("px-4 py-3.5 font-semibold whitespace-nowrap",txn.type==="income"?"text-green-500":"text-foreground")}>
                    {txn.type==="income"?"+":"-"}{formatCurrency(txn.amount)}
                  </td>
                  <td className="px-4 py-3.5 text-muted-foreground text-xs whitespace-nowrap">{txn.account}</td>
                  <td className="px-4 py-3.5">
                    <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium",{
                      "bg-green-500/10 text-green-600":txn.status==="completed",
                      "bg-amber-500/10 text-amber-600":txn.status==="pending",
                      "bg-red-500/10 text-red-500":txn.status==="failed",
                    })}>{txn.status}</span>
                  </td>
                  {(can("edit")||can("delete"))&&(
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {can("edit")&&<button onClick={()=>setModal({mode:"edit",transaction:txn})} className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors" title="Edit"><Pencil size={13}/></button>}
                        {can("delete")&&<button onClick={()=>handleDelete(txn.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors" title="Delete"><Trash2 size={13}/></button>}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {modal&&<TransactionModal mode={modal.mode} transaction={modal.transaction} onSave={handleSave} onClose={()=>setModal(null)}/>}
    </div>
  );
}
