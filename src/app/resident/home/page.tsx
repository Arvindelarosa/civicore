"use client";
import React from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { mockResidents, mockServiceRequests, mockIncidents } from "@/data/mock";
import { FileText, AlertTriangle, Megaphone, Sparkles, ArrowRight, Clock } from "lucide-react";
import { Card, Badge } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export default function ResidentDashboard() {
    const { user } = useAuth();

    // Find resident data mock match or fallback to first
    const resident = mockResidents.find(r => r.fullname === user?.name) || mockResidents[0];
    const myRequests = mockServiceRequests.filter(r => r.resident === resident.fullname);
    const myIncidents = mockIncidents.filter(i => i.reporter === resident.fullname);

    const quickActions = [
        { title: "Request Document", icon: FileText, href: "/resident/requests", color: "bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-200" },
        { title: "Report Incident", icon: AlertTriangle, href: "/resident/incidents", color: "bg-red-50 text-red-600 hover:bg-red-100 border-red-200" },
        { title: "Announcements", icon: Megaphone, href: "/resident/announcements", color: "bg-amber-50 text-amber-600 hover:bg-amber-100 border-amber-200" },
        { title: "Ask AI Assistant", icon: Sparkles, href: "/resident/assistant", color: "bg-purple-50 text-purple-600 hover:bg-purple-100 border-purple-200" },
    ];

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-3xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name?.split(" ")[0] || "Resident"}! 👋</h1>
                    <p className="text-blue-100 max-w-xl text-sm leading-relaxed mb-6">
                        Access barangay services, request official documents, and stay updated with your community from the comfort of your home.
                    </p>
                    <div className="flex gap-4">
                        <Link href="/resident/requests" className="bg-white text-blue-700 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:bg-blue-50 transition-colors flex items-center gap-2">
                            New Request <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
                <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-1/4 translate-y-1/4">
                    <HomeIcon className="w-64 h-64" />
                </div>
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-lg font-bold text-slate-800 mb-3 ml-1">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    {quickActions.map(action => (
                        <Link key={action.title} href={action.href} className={`flex flex-col items-center justify-center p-5 rounded-2xl border transition-all text-center group ${action.color}`}>
                            <action.icon className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-semibold">{action.title}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Requests */}
                <Card title="My Recent Requests" action={<Link href="/resident/requests" className="text-xs text-blue-600 hover:underline">View all</Link>}>
                    {myRequests.length === 0 ? (
                        <div className="text-center py-8 text-slate-500 text-sm">No service requests found.</div>
                    ) : (
                        <div className="space-y-3">
                            {myRequests.slice(0, 3).map(req => (
                                <div key={req.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center"><FileText className="w-5 h-5 text-slate-500" /></div>
                                        <div>
                                            <div className="font-semibold text-slate-800 text-sm">{req.type}</div>
                                            <div className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(req.date)}</div>
                                        </div>
                                    </div>
                                    <Badge status={req.status} />
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* Recent Incidents */}
                <Card title="My Incident Reports" action={<Link href="/resident/incidents" className="text-xs text-blue-600 hover:underline">View all</Link>}>
                    {myIncidents.length === 0 ? (
                        <div className="text-center py-8 text-slate-500 text-sm">No incident reports filed.</div>
                    ) : (
                        <div className="space-y-3">
                            {myIncidents.slice(0, 3).map(inc => (
                                <div key={inc.id} className="flex justify-between items-center p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-red-500" /></div>
                                        <div>
                                            <div className="font-semibold text-slate-800 text-sm">{inc.type}</div>
                                            <div className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(inc.date)}</div>
                                        </div>
                                    </div>
                                    <Badge status={inc.status} />
                                </div>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}

function HomeIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
    );
}
