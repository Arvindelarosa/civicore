"use client";
import React, { useState } from "react";
import { mockAnnouncements } from "@/data/mock";
import { formatDate } from "@/lib/utils";
import { Bell, AlertTriangle, Calendar, Search } from "lucide-react";
import { Card, Select } from "@/components/ui";

const TYPE_ICONS: Record<string, React.ReactNode> = {
    Alert: <AlertTriangle className="w-5 h-5 text-red-500" />,
    Event: <Calendar className="w-5 h-5 text-blue-500" />,
    Announcement: <Bell className="w-5 h-5 text-amber-500" />,
};

const TYPE_COLORS: Record<string, string> = {
    Alert: "border-l-red-500 bg-red-50/50",
    Event: "border-l-blue-500 bg-blue-50/50",
    Announcement: "border-l-amber-500 bg-amber-50/50",
};

export default function AnnouncementsPage() {
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("All");

    const filtered = mockAnnouncements.filter(a =>
        (filterType === "All" || a.type === filterType) &&
        (a.title.toLowerCase().includes(search.toLowerCase()) || a.body.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Community Announcements</h1>
                <p className="text-slate-500 text-sm">Stay updated with the latest news and events from your barangay</p>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search announcements..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none" />
                    </div>
                    <Select value={filterType} onChange={e => setFilterType(e.target.value)} className="w-full sm:w-48">
                        <option value="All">All Types</option>
                        <option>Announcement</option>
                        <option>Alert</option>
                        <option>Event</option>
                    </Select>
                </div>
            </Card>

            <div className="space-y-4">
                {filtered.length === 0 ? (
                    <div className="py-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-100">No announcements found.</div>
                ) : (
                    filtered.map(ann => (
                        <div key={ann.id} className={`bg-white rounded-2xl border border-slate-100 border-l-4 p-5 hover:shadow-md transition-shadow ${TYPE_COLORS[ann.type] || "border-l-slate-300"}`}>
                            <div className="flex items-start gap-4">
                                <div className="mt-1 flex-shrink-0 bg-white p-2 rounded-xl shadow-sm border border-slate-100">
                                    {TYPE_ICONS[ann.type] || <Bell className="w-5 h-5 text-slate-400" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-2 mb-3">
                                        {ann.urgent && (
                                            <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full flex-shrink-0 animate-pulse-soft">⚠ URGENT</span>
                                        )}
                                        <h2 className="text-lg font-bold text-slate-800 leading-snug">{ann.title}</h2>
                                    </div>
                                    <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line mb-4">
                                        {ann.body}
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-slate-500 bg-white/50 px-3 py-2 rounded-lg inline-block md:flex mt-2">
                                        <span className="flex items-center gap-1 font-medium"><Calendar className="w-3.5 h-3.5" /> Posted {formatDate(ann.date)}</span>
                                        <span className="mt-1 md:mt-0 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200">{ann.type}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
