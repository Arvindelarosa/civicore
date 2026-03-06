"use client";
import React, { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
    gradient: string;
    delay?: number;
}

export function StatCard({ title, value, icon: Icon, trend, trendUp, gradient, delay = 0 }: StatCardProps) {
    return (
        <div
            className={`${gradient} rounded-2xl p-5 text-white shadow-lg card-hover animate-fade-in-up`}
            style={{ animationDelay: `${delay}ms`, opacity: 0 }}
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-medium text-white/70 uppercase tracking-wider">{title}</p>
                    <p className="text-3xl font-bold mt-1">{value}</p>
                    {trend && (
                        <p className={`text-xs mt-2 font-medium ${trendUp ? "text-green-200" : "text-red-200"}`}>
                            {trendUp ? "↑" : "↓"} {trend}
                        </p>
                    )}
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>
        </div>
    );
}

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
    action?: ReactNode;
}

export function Card({ children, className, title, subtitle, action }: CardProps) {
    return (
        <div className={cn("bg-white rounded-2xl shadow-card border border-slate-100", className)}>
            {(title || action) && (
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <div>
                        {title && <h3 className="font-semibold text-slate-800">{title}</h3>}
                        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
                    </div>
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className="p-6">{children}</div>
        </div>
    );
}

interface BadgeProps {
    status: string;
    className?: string;
}

const statusMap: Record<string, string> = {
    Approved: "bg-green-100 text-green-700 border border-green-200",
    Pending: "bg-amber-100 text-amber-700 border border-amber-200",
    Processing: "bg-blue-100 text-blue-700 border border-blue-200",
    Rejected: "bg-red-100 text-red-700 border border-red-200",
    Completed: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    "In Progress": "bg-blue-100 text-blue-700 border border-blue-200",
    Active: "bg-green-100 text-green-700 border border-green-200",
    Inactive: "bg-gray-100 text-gray-600 border border-gray-200",
    Open: "bg-amber-100 text-amber-700 border border-amber-200",
    Resolved: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    "Under Investigation": "bg-purple-100 text-purple-700 border border-purple-200",
    Planning: "bg-sky-100 text-sky-700 border border-sky-200",
    Good: "bg-green-100 text-green-700 border border-green-200",
    Fair: "bg-amber-100 text-amber-700 border border-amber-200",
};

export function Badge({ status, className }: BadgeProps) {
    const styles = statusMap[status] ?? "bg-gray-100 text-gray-600 border border-gray-200";
    return (
        <span className={cn("inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium", styles, className)}>
            {status}
        </span>
    );
}

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    maxWidth?: string;
}

export function Modal({ open, onClose, title, children, maxWidth = "max-w-lg" }: ModalProps) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className={cn("relative bg-white rounded-2xl shadow-2xl w-full animate-fade-in-up p-6", maxWidth)} style={{ opacity: 0 }}>
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-slate-800">{title}</h2>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 text-slate-500 transition-colors">
                        ✕
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "success" | "ghost";
    size?: "sm" | "md" | "lg";
    loading?: boolean;
    children: ReactNode;
}

export function Button({ variant = "primary", size = "md", loading, children, className, ...props }: ButtonProps) {
    const variants = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm",
        secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
        danger: "bg-red-500 hover:bg-red-600 text-white shadow-sm",
        success: "bg-green-500 hover:bg-green-600 text-white shadow-sm",
        ghost: "hover:bg-slate-100 text-slate-600",
    };
    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
    };
    return (
        <button
            className={cn(
                "inline-flex items-center gap-2 font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                sizes[size],
                className
            )}
            disabled={loading || props.disabled}
            {...props}
        >
            {loading && <span className="spinner scale-75" />}
            {children}
        </button>
    );
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className={cn(
                "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400",
                "focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all",
                className
            )}
            {...props}
        />
    );
}

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
    return (
        <select
            className={cn(
                "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-800",
                "focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all",
                className
            )}
            {...props}
        >
            {children}
        </select>
    );
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea
            className={cn(
                "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400",
                "focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all resize-none",
                className
            )}
            {...props}
        />
    );
}

export function EmptyState({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <Icon className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-700 mb-1">{title}</h3>
            <p className="text-sm text-slate-500 max-w-xs">{description}</p>
        </div>
    );
}
