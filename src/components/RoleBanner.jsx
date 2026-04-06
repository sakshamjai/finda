import { Eye, Lock, ShieldCheck } from "lucide-react";
import { useRole } from "../context/RoleContext";
import { cn } from "../lib/utils";

export default function RoleBanner() {
  const { role } = useRole();
  const config = {
    viewer: { icon: Eye,        text: "View Only Mode — You can see data but cannot make any changes.",                                  cls: "bg-slate-50 border-slate-200 text-slate-600",   icls: "text-slate-400" },
    editor: { icon: Lock,       text: "Editor Mode — You can edit existing transactions but cannot add or delete.",                     cls: "bg-amber-50 border-amber-200 text-amber-700",   icls: "text-amber-400" },
    admin:  { icon: ShieldCheck, text: "Admin Mode — Full access. Add, edit, delete transactions and manage budget.",                   cls: "bg-sky-50 border-sky-200 text-sky-700",         icls: "text-sky-400"   },
  };
  const { icon: Icon, text, cls, icls } = config[role];
  return (
    <div className={cn("flex items-center gap-2.5 px-4 py-2.5 rounded-lg border text-sm font-medium mb-6", cls)}>
      <Icon size={15} className={icls} />
      <span>{text}</span>
    </div>
  );
}
