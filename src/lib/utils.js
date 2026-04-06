import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount, showSign = false) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));
  if (showSign) return amount >= 0 ? `+${formatted}` : `-${formatted}`;
  return amount < 0 ? `-${formatted}` : formatted;
}

export function formatDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  return new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric",
  }).format(date);
}

export function formatPercent(value, showSign = false) {
  const formatted = `${Math.abs(value).toFixed(2)}%`;
  if (showSign) return value >= 0 ? `+${formatted}` : `-${formatted}`;
  return formatted;
}
