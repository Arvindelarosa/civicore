"use client";
import React, { useState } from "react";
import { Plus, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { Card, Button, Modal, Input, Select, Badge } from "@/components/ui";
import { mockFinances, Finance } from "@/data/mock";
import { mockChartData } from "@/data/mock";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer
} from "recharts";
import toast from "react-hot-toast";

export default function FinancesPage() {
    const [records, setRecords] = useState<Finance[]>(mockFinances);
    const [modalOpen, setModalOpen] = useState(false);
    const [filterType, setFilterType] = useState("All");
    const [form, setForm] = useState({ type: "Income", category: "", description: "", amount: "", date: "" });

    const filtered = filterType === "All" ? records : records.filter(r => r.type === filterType);
    const totalIncome = records.filter(r => r.type === "Income").reduce((s, r) => s + r.amount, 0);
    const totalExpense = records.filter(r => r.type === "Expense").reduce((s, r) => s + r.amount, 0);
    const balance = totalIncome - totalExpense;

    const handleAdd = () => {
        const newR: Finance = {
            id: `F${String(records.length + 1).padStart(3, "0")}`,
            type: form.type as "Income" | "Expense",
            category: form.category,
            description: form.description,
            amount: parseFloat(form.amount),
            date: form.date,
        };
        setRecords([newR, ...records]);
        setModalOpen(false);
        setForm({ type: "Income", category: "", description: "", amount: "", date: "" });
        toast.success("Record added successfully!");
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Financial Management</h1>
                    <p className="text-slate-500 text-sm">Track income, expenses and budget transparency</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Add Record</Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="stat-green rounded-2xl p-5 text-white shadow-lg">
                    <div className="flex items-center gap-2 mb-1"><TrendingUp className="w-5 h-5" /><span className="text-xs font-medium opacity-80">Total Income</span></div>
                    <div className="text-3xl font-bold">{formatCurrency(totalIncome)}</div>
                </div>
                <div className="stat-red rounded-2xl p-5 text-white shadow-lg">
                    <div className="flex items-center gap-2 mb-1"><TrendingDown className="w-5 h-5" /><span className="text-xs font-medium opacity-80">Total Expenses</span></div>
                    <div className="text-3xl font-bold">{formatCurrency(totalExpense)}</div>
                </div>
                <div className={`${balance >= 0 ? "stat-blue" : "stat-red"} rounded-2xl p-5 text-white shadow-lg`}>
                    <div className="flex items-center gap-2 mb-1"><DollarSign className="w-5 h-5" /><span className="text-xs font-medium opacity-80">Net Balance</span></div>
                    <div className="text-3xl font-bold">{formatCurrency(Math.abs(balance))}</div>
                    <div className="text-xs opacity-70 mt-1">{balance >= 0 ? "Surplus" : "Deficit"}</div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <Card title="Income vs Expenses" subtitle="Last 6 months trend">
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={mockChartData.financialByMonth}>
                            <defs>
                                <linearGradient id="ig" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                            <Area type="monotone" dataKey="income" name="Income" stroke="#22c55e" fill="url(#ig)" strokeWidth={2} />
                            <Area type="monotone" dataKey="expense" name="Expenses" stroke="#ef4444" fill="url(#eg)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                <Card title="Monthly Comparison" subtitle="Bar view">
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={mockChartData.financialByMonth}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                            <Bar dataKey="income" name="Income" fill="#22c55e" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="expense" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Filter & Table */}
            <Card title="Transaction Ledger" action={
                <div className="flex gap-2">
                    {["All", "Income", "Expense"].map(t => (
                        <button key={t} onClick={() => setFilterType(t)} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${filterType === t ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{t}</button>
                    ))}
                </div>
            }>
                <div className="overflow-x-auto -mx-6 -mb-6">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Category</th>
                                <th>Description</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(r => (
                                <tr key={r.id}>
                                    <td className="text-slate-500 text-xs">{formatDate(r.date)}</td>
                                    <td>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${r.type === "Income" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                            {r.type === "Income" ? "↑" : "↓"} {r.type}
                                        </span>
                                    </td>
                                    <td className="text-slate-600 text-xs">{r.category}</td>
                                    <td className="text-slate-700">{r.description}</td>
                                    <td className={`font-bold ${r.type === "Income" ? "text-green-600" : "text-red-600"}`}>
                                        {r.type === "Income" ? "+" : "-"}{formatCurrency(r.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Add Record Modal */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Financial Record">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Type *</label>
                        <Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                            <option>Income</option>
                            <option>Expense</option>
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Category</label>
                        <Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="e.g. Personnel, Infrastructure, Taxes" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Description</label>
                        <Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Brief description" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Amount (₱) *</label>
                        <Input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="0.00" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Date *</label>
                        <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.amount || !form.date}>Add Record</Button>
                </div>
            </Modal>
        </div>
    );
}
