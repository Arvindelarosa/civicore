"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
    LayoutDashboard, Users, Home, FileText, AlertTriangle,
    DollarSign, Package, FolderKanban, Megaphone, Settings,
    ChevronLeft, ChevronRight, Building2, UserCog, BarChart3,
    Sparkles, Bell, LogOut, Shield, X, Menu
} from "lucide-react";

const adminLinks = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/residents", label: "Residents", icon: Users },
    { href: "/admin/households", label: "Households", icon: Home },
    { href: "/admin/services", label: "Services", icon: FileText },
    { href: "/admin/documents", label: "Documents", icon: FileText },
    { href: "/admin/incidents", label: "Incidents", icon: AlertTriangle },
    { href: "/admin/finances", label: "Finances", icon: DollarSign },
    { href: "/admin/inventory", label: "Inventory", icon: Package },
    { href: "/admin/projects", label: "Projects", icon: FolderKanban },
    { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
];

const superAdminLinks = [
    { href: "/superadmin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/superadmin/barangays", label: "Barangays", icon: Building2 },
    { href: "/superadmin/admins", label: "Admin Users", icon: UserCog },
    { href: "/superadmin/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/superadmin/settings", label: "Settings", icon: Settings },
];

const residentLinks = [
    { href: "/resident/home", label: "Home", icon: LayoutDashboard },
    { href: "/resident/profile", label: "My Profile", icon: Users },
    { href: "/resident/requests", label: "My Requests", icon: FileText },
    { href: "/resident/incidents", label: "Report Incident", icon: AlertTriangle },
    { href: "/resident/announcements", label: "Announcements", icon: Megaphone },
    { href: "/resident/assistant", label: "AI Assistant", icon: Sparkles },
];

interface SidebarProps {
    mobileOpen?: boolean;
    onMobileClose?: () => void;
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const links = user?.role === "superadmin" ? superAdminLinks
        : user?.role === "admin" ? adminLinks
            : residentLinks;

    const roleLabel = user?.role === "superadmin" ? "Super Admin"
        : user?.role === "admin" ? "Barangay Admin"
            : "Resident Portal";

    const roleColor = user?.role === "superadmin" ? "bg-purple-500/20 text-purple-200"
        : user?.role === "admin" ? "bg-blue-500/20 text-blue-200"
            : "bg-green-500/20 text-green-200";

    return (
        <>
            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={onMobileClose}
                />
            )}

            <aside
                className={`
          fixed top-0 left-0 h-full z-40 flex flex-col
          bg-[#0f2044] text-white
          transition-all duration-300 ease-in-out
          shadow-xl
          ${collapsed ? "w-[72px]" : "w-[260px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
            >
                {/* Logo */}
                <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${collapsed ? "justify-center" : ""}`}>
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0">
                        <Shield className="w-5 h-5 text-white" />
                    </div>
                    {!collapsed && (
                        <div>
                            <div className="font-bold text-sm leading-tight">SmartBarangay</div>
                            <div className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${roleColor}`}>{roleLabel}</div>
                        </div>
                    )}
                    <button
                        onClick={onMobileClose}
                        className="ml-auto md:hidden text-white/60 hover:text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* User info */}
                {!collapsed && user && (
                    <div className="px-4 py-3 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-xs font-bold">
                                {user.name.charAt(0)}
                            </div>
                            <div className="min-w-0">
                                <div className="text-xs font-semibold truncate">{user.name}</div>
                                <div className="text-[10px] text-white/50 truncate">{user.email}</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-4 px-2">
                    {links.map(({ href, label, icon: Icon }) => {
                        const active = pathname === href || pathname.startsWith(href + "/");
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={onMobileClose}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium
                  transition-all duration-200
                  ${active
                                        ? "nav-active"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                    }
                  ${collapsed ? "justify-center" : ""}
                `}
                                title={collapsed ? label : undefined}
                            >
                                <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${active ? "text-white" : ""}`} />
                                {!collapsed && <span>{label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom actions */}
                <div className="border-t border-white/10 p-2">
                    <button
                        onClick={logout}
                        className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors ${collapsed ? "justify-center" : ""}`}
                    >
                        <LogOut className="w-4 h-4 flex-shrink-0" />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>

                {/* Collapse toggle (desktop only) */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="hidden md:flex absolute -right-3 top-20 w-6 h-6 bg-[#1e40af] rounded-full items-center justify-center shadow-lg hover:bg-blue-600 transition-colors"
                >
                    {collapsed
                        ? <ChevronRight className="w-3 h-3 text-white" />
                        : <ChevronLeft className="w-3 h-3 text-white" />
                    }
                </button>
            </aside>
        </>
    );
}
