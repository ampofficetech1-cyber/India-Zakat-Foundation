import { createCn } from "cn/config";

// Teach the class merger about our custom typography tokens (globals.css @theme).
// Without this, `text-display`, `text-body` etc. are mistaken for text COLOURS,
// so cn() drops either them or `text-foreground` when both are present.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "section", "subheading", "body", "small"] }],
    },
  },
});

export function formatINR(amount: number, compact = false): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
    notation: compact ? "compact" : "standard",
  }).format(amount);
}

export function formatNumber(value: number, compact = false): string {
  return new Intl.NumberFormat("en-IN", {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

export function percentFunded(raised: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((raised / goal) * 100));
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
