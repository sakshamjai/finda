import { useState, useEffect } from "react";
import { X, Save, Plus } from "lucide-react";
import { cn } from "../lib/utils";

const CATEGORIES = ["Income","Groceries","Entertainment","Transportation","Housing","Health","Shopping","Utilities","Dining","Insurance","Transfer"];
const ACCOUNTS   = ["Chase Checking","Amex Gold","Chase Savings","Fidelity Brokerage"];
const STATUSES   = ["completed","pending","failed"];
const EMPTY = { description: "", date: new Date().toISOString().split("T")[0], category: "Groceries", amount: "", type: "expense", status: "completed", account: "Chase Checking" };

export default function TransactionModal({ mode = "add", transaction = null, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(mode === "edit" && transaction ? { ...transaction } : { ...EMPTY, id: `t${Date.now()}` });
  }, [mode, transaction]);

  function set(field, value) { setForm(prev => ({ ...prev, [field]: value })); }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description.trim() || !form.amount) return;
    onSave({ ...form, amount: parseFloat(form.amount) });
  }

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div style={{ position: "relative", width: "100%", maxWidth: "512px" }} className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              {mode === "add" ? <Plus size={14} className="text-primary" /> : <Save size={14} className="text-primary" />}
            </div>
            <h2 className="font-semibold text-foreground">{mode === "add" ? "Add Transaction" : "Edit Transaction"}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"><X size={16} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Description *</label>
            <input type="text" required value={form.description} onChange={e => set("description", e.target.value)} placeholder="e.g. Grocery run"
              className="w-full px-3 py-2 text-sm bg-muted/40 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Amount *</label>
              <input type="number" required min="0.01" step="0.01" value={form.amount} onChange={e => set("amount", e.target.value)} placeholder="0.00"
                className="w-full px-3 py-2 text-sm bg-muted/40 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Date</label>
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)}
                className="w-full px-3 py-2 text-sm bg-muted/40 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Type</label>
              <div className="flex rounded-lg border border-input overflow-hidden">
                {["income","expense"].map(t => (
                  <button key={t} type="button" onClick={() => set("type", t)}
                    className={cn("flex-1 py-2 text-xs font-semibold capitalize transition-colors",
                      form.type === t ? (t === "income" ? "bg-green-500 text-white" : "bg-red-500 text-white") : "bg-muted/40 text-muted-foreground hover:bg-muted")}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Status</label>
              <select value={form.status} onChange={e => set("status", e.target.value)}
                className="w-full px-3 py-2 text-sm bg-muted/40 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Category</label>
              <select value={form.category} onChange={e => set("category", e.target.value)}
                className="w-full px-3 py-2 text-sm bg-muted/40 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Account</label>
              <select value={form.account} onChange={e => set("account", e.target.value)}
                className="w-full px-3 py-2 text-sm bg-muted/40 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                {ACCOUNTS.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-muted transition-colors">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
              {mode === "add" ? "Add Transaction" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
