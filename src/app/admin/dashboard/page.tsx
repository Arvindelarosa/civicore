"use client";
import React from "react";
import {
    Users, Home, FileText, AlertTriangle, DollarSign,
    Package, FolderKanban, TrendingUp, CheckCircle, Clock
} from "lucide-react";
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { StatCard, Card, Badge } from "@/components/ui";
import { mockDashboardStats, mockChartData, mockServiceRequests, mockAnnouncements } from "@/data/mock";
import { formatCurrency, formatDate } from "@/lib/utils";

const COLORS = ["#1e40af", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function AdminDashboard() {
    const stats = mockDashboardStats;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="animate-fade-in-up" style={{ opacity: 0 }}>
                <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
                <p className="text-slate-500 text-sm mt-0.5">Barangay Sto. Niño · Quezon City, Metro Manila · March 6, 2026</p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                <StatCard title="Total Residents" value={stats.totalResidents.toLocaleString()} icon={Users} trend="12 new this month" trendUp gradient="stat-blue" delay={0} />
                <StatCard title="Households" value={stats.totalHouseholds.toLocaleString()} icon={Home} trend="3 new" trendUp gradient="stat-green" delay={50} />
                <StatCard title="Pending Requests" value={stats.pendingRequests} icon={Clock} trend="5 urgent" gradient="stat-amber" delay={100} />
                <StatCard title="Active Projects" value={stats.activeProjects} icon={FolderKanban} trend="On schedule" trendUp gradient="stat-purple" delay={150} />
                <StatCard title="Monthly Revenue" value={formatCurrency(stats.monthlyRevenue)} icon={DollarSign} trend="8% vs last month" trendUp gradient="stat-cyan" delay={200} />
                <StatCard title="Incidents Resolved" value={stats.resolvedIncidents} icon={CheckCircle} trend="This quarter" trendUp gradient="stat-green" delay={250} />
                <StatCard title="Announcements" value={stats.totalAnnouncements} icon={TrendingUp} gradient="stat-blue" delay={300} />
                <StatCard title="Satisfaction Rate" value={`${stats.satisfactionRate}%`} icon={TrendingUp} trend="2.1% improvement" trendUp gradient="stat-green" delay={350} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                {/* Financial Chart */}
                <Card className="xl:col-span-2 animate-fade-in-up stagger-2" style={{ opacity: 0 }} title="Financial Overview" subtitle="Income vs Expenses (Last 6 months)">
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={mockChartData.financialByMonth}>
                            <defs>
                                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                            <Area type="monotone" dataKey="income" name="Income" stroke="#1e40af" fill="url(#incomeGrad)" strokeWidth={2} />
                            <Area type="monotone" dataKey="expense" name="Expenses" stroke="#ef4444" fill="url(#expenseGrad)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                {/* Gender Distribution */}
                <Card className="animate-fade-in-up stagger-3" style={{ opacity: 0 }} title="Population Distribution" subtitle="By gender">
                    <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                            <Pie data={mockChartData.genderDistribution} cx="50%" cy="50%" outerRadius={65} dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                                {mockChartData.genderDistribution.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-2">
                        {mockChartData.ageDistribution.map((d, i) => (
                            <div key={d.group} className="flex items-center justify-between py-1 text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                                    <span className="text-slate-600">Age {d.group}</span>
                                </div>
                                <span className="font-semibold text-slate-700">{d.count.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Requests chart + recent */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {/* Requests Bar Chart */}
                <Card title="Service Requests" subtitle="By type - last 6 months" className="animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={mockChartData.requestsByMonth}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                            <Bar dataKey="clearance" name="Clearance" fill="#1e40af" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="residency" name="Residency" fill="#22c55e" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="indigency" name="Indigency" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="business" name="Business" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Recent Requests */}
                <Card title="Recent Requests" subtitle="Latest service submissions" action={<a href="/admin/services" className="text-xs text-blue-600 hover:underline">View all</a>} className="animate-fade-in-up stagger-5" style={{ opacity: 0 }}>
                    <div className="space-y-3">
                        {mockServiceRequests.slice(0, 5).map(req => (
                            <div key={req.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs flex-shrink-0">
                                    {req.resident.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium text-slate-700 truncate">{req.resident}</div>
                                    <div className="text-xs text-slate-500">{req.type}</div>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <Badge status={req.status} />
                                    <span className="text-[10px] text-slate-400">{formatDate(req.date)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Announcements */}
            <Card title="Recent Announcements" subtitle="Community updates" action={<a href="/admin/announcements" className="text-xs text-blue-600 hover:underline">Manage</a>} className="animate-fade-in-up stagger-6" style={{ opacity: 0 }}>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {mockAnnouncements.slice(0, 3).map(ann => (
                        <div key={ann.id} className={`p-4 rounded-xl border ${ann.urgent ? "border-red-200 bg-red-50" : "border-slate-100 bg-slate-50"}`}>
                            {ann.urgent && <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full mb-2 block w-fit">URGENT</span>}
                            <div className="text-sm font-semibold text-slate-800 mb-1">{ann.title}</div>
                            <div className="text-xs text-slate-500 line-clamp-2">{ann.body}</div>
                            <div className="text-[10px] text-slate-400 mt-2">{formatDate(ann.date)}</div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
