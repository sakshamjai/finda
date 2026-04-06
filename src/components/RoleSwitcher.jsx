import { useState, useRef, useEffect } from "react";
import { Shield, ChevronDown } from "lucide-react";
import { useRole, ROLE_META } from "../context/RoleContext";
import { cn } from "../lib/utils";

export default function RoleSwitcher() {
  const { role, setRole } = useRole();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function close(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const current = ROLE_META[role];

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-white hover:bg-muted/50 transition-colors text-sm font-medium"
      >
        <Shield size={14} className="text-primary shrink-0" />
        <span className="text-muted-foreground text-xs">Role:</span>
        <span className={cn("font-semibold", current.color)}>{current.label}</span>
        <ChevronDown size={12} className={cn("text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: "260px", zIndex: 50 }}
          className="bg-white border border-border rounded-xl shadow-xl overflow-hidden">
          <div className="px-3 py-2.5 border-b border-border bg-muted/30">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Switch Role</p>
            <p className="text-xs text-muted-foreground mt-0.5">Simulates frontend RBAC</p>
          </div>
          <div className="p-1.5 space-y-0.5">
            {Object.entries(ROLE_META).map(([key, meta]) => (
              <button
                key={key}
                onClick={() => { setRole(key); setOpen(false); }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors",
                  role === key ? "bg-primary/10" : "hover:bg-muted/50"
                )}
              >
                <span className="text-lg w-6 text-center">{meta.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("text-sm font-semibold", meta.color)}>{meta.label}</span>
                    {role === key && <span className="text-xs bg-primary text-white px-1.5 py-0.5 rounded-full">Active</span>}
                  </div>
                  <p className="text-xs text-muted-foreground">{meta.description}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="px-3 py-2.5 border-t border-border bg-muted/20 space-y-1">
            <p className="text-xs text-muted-foreground"><span className="font-medium text-slate-500">👁 Viewer</span> — view data only</p>
            <p className="text-xs text-muted-foreground"><span className="font-medium text-amber-600">✏️ Editor</span> — edit transactions</p>
            <p className="text-xs text-muted-foreground"><span className="font-medium text-sky-500">🔑 Admin</span> — add, edit, delete, manage budget</p>
          </div>
        </div>
      )}
    </div>
  );
}
