"use client";
import React from "react";
import {
    Building2, Users, Globe, TrendingUp, ShieldCheck, Database
} from "lucide-react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { StatCard, Card, Badge } from "@/components/ui";
import { mockBarangays, mockUsers } from "@/data/mock";
import { formatNumber } from "@/lib/utils";

const COLORS = ["#1e40af", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

const platformStats = [
    { label: "Jan", barangays: 3, admins: 12, residents: 8400 },
    { label: "Feb", barangays: 4, admins: 16, residents: 12200 },
    { label: "Mar", barangays: 5, admins: 20, residents: 15890 },
];

export default function SuperAdminDashboard() {
    const totalPop = mockBarangays.reduce((s, b) => s + b.population, 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Platform Overview</h1>
                <p className="text-slate-500 text-sm">SmartBarangay Super Admin · System-wide metrics and management</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <StatCard title="Total Barangays" value={mockBarangays.length} icon={Building2} trend="Active instances" trendUp gradient="stat-blue" delay={0} />
                <StatCard title="Admin Users" value={mockUsers.filter(u => u.role === "admin").length} icon={Users} gradient="stat-purple" delay={50} />
                <StatCard title="Total Population" value={formatNumber(totalPop)} icon={Globe} trend="Across all barangays" trendUp gradient="stat-green" delay={100} />
                <StatCard title="Platform Uptime" value="99.97%" icon={ShieldCheck} trend="Last 30 days" trendUp gradient="stat-cyan" delay={150} />
                <StatCard title="Registered Residents" value={formatNumber(totalPop)} icon={Users} trend="Total platform-wide" trendUp gradient="stat-amber" delay={200} />
                <StatCard title="Data Records" value="42,850" icon={Database} trend="Across all modules" trendUp gradient="stat-blue" delay={250} />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <Card title="Platform Growth" subtitle="Barangays & admins by month">
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={platformStats}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="label" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ borderRadius: "12px", border: "none" }} />
                            <Bar dataKey="barangays" name="Barangays" fill="#1e40af" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="admins" name="Admins" fill="#22c55e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                <Card title="Population by Barangay" subtitle="Distribution">
                    <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                            <Pie data={mockBarangays} dataKey="population" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name.split(" ").pop()} ${(percent * 100).toFixed(0)}%`} labelLine={true} fontSize={10}>
                                {mockBarangays.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            <Card title="Registered Barangays" subtitle="Platform instances">
                <div className="overflow-x-auto -mx-6 -mb-6">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Barangay</th>
                                <th>Municipality</th>
                                <th>Captain</th>
                                <th>Population</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockBarangays.map(b => (
                                <tr key={b.id}>
                                    <td className="font-semibold text-slate-800">{b.name}</td>
                                    <td className="text-slate-600">{b.municipality}</td>
                                    <td className="text-slate-600">{b.captain}</td>
                                    <td className="font-semibold text-slate-700">{formatNumber(b.population)}</td>
                                    <td><Badge status="Active" /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
