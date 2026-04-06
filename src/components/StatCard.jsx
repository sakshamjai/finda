import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../lib/utils";

export default function StatCard({ title, value, change, changePositive, icon: Icon, iconColor = "text-primary", subtitle }) {
  return (
    <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <div className="p-2 rounded-lg bg-muted"><Icon size={16} className={iconColor} /></div>
      </div>
      <p className="text-2xl font-bold text-foreground leading-tight">{value}</p>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      {change && (
        <div className={cn("flex items-center gap-1 mt-2 text-xs font-medium", changePositive ? "text-green-500" : "text-red-500")}>
          {changePositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{change} from last month</span>
        </div>
      )}
    </div>
  );
}
