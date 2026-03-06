import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
        minimumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export function formatNumber(n: number): string {
    return new Intl.NumberFormat("en-PH").format(n);
}

export function getStatusVariant(status: string): string {
    const map: Record<string, string> = {
        Approved: "badge-approved",
        Pending: "badge-pending",
        Processing: "badge-processing",
        Rejected: "badge-rejected",
        Completed: "badge-completed",
        Active: "badge-active",
        Inactive: "badge-inactive",
        Open: "badge-pending",
        Resolved: "badge-completed",
        "Under Investigation": "badge-processing",
        "In Progress": "badge-processing",
        Planning: "badge-pending",
    };
    return map[status] ?? "badge-inactive";
}

export function getInitials(name: string): string {
    return name.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
}

export function getSeverityColor(severity: string): string {
    const map: Record<string, string> = {
        High: "text-red-600 bg-red-50 border-red-200",
        Medium: "text-amber-600 bg-amber-50 border-amber-200",
        Low: "text-green-600 bg-green-50 border-green-200",
    };
    return map[severity] ?? "text-slate-600 bg-slate-50 border-slate-200";
}
