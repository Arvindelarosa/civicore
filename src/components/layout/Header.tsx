"use client";
import React from "react";
import { Bell, Menu, Search, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface HeaderProps {
    onMobileMenuOpen: () => void;
    title?: string;
}

export default function Header({ onMobileMenuOpen, title }: HeaderProps) {
    const { user } = useAuth();

    const roleLabel = user?.role === "superadmin" ? "Super Admin"
        : user?.role === "admin" ? "Barangay Admin"
            : "Resident";

    const roleColor = user?.role === "superadmin" ? "bg-purple-100 text-purple-700"
        : user?.role === "admin" ? "bg-blue-100 text-blue-700"
            : "bg-green-100 text-green-700";

    return (
        <header className="fixed top-0 right-0 left-0 md:left-[260px] h-16 bg-white/90 backdrop-blur border-b border-slate-200 z-20 flex items-center px-4 md:px-6 gap-4">
            {/* Mobile menu button */}
            <button
                onClick={onMobileMenuOpen}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-600"
            >
                <Menu className="w-5 h-5" />
            </button>

            {/* Page title */}
            {title && (
                <h1 className="text-base font-semibold text-slate-800 hidden md:block">{title}</h1>
            )}

            {/* Search */}
            <div className="flex-1 max-w-md hidden md:flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search residents, requests..."
                    className="bg-transparent text-sm text-slate-600 placeholder-slate-400 outline-none flex-1"
                />
            </div>

            <div className="flex items-center gap-3 ml-auto">
                {/* Notifications */}
                <button className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-600">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
                </button>

                {/* User menu */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold shadow">
                        {user?.name?.charAt(0) ?? "U"}
                    </div>
                    <div className="hidden md:block">
                        <div className="text-sm font-semibold text-slate-700 leading-tight">{user?.name ?? "User"}</div>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${roleColor}`}>{roleLabel}</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400 hidden md:block" />
                </div>
            </div>
        </header>
    );
}
