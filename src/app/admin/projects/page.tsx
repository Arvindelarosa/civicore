"use client";
import React, { useState } from "react";
import { Plus, FolderKanban, TrendingUp } from "lucide-react";
import { Card, Badge, Button, Modal, Input, Select, Textarea } from "@/components/ui";
import { mockProjects, Project } from "@/data/mock";
import { formatCurrency, formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>(mockProjects);
    const [filterStatus, setFilterStatus] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: "", status: "Planning", budget: "", startDate: "", endDate: "", assignedOfficials: "" });

    const filtered = filterStatus === "All" ? projects : projects.filter(p => p.status === filterStatus);

    const handleAdd = () => {
        const newP: Project = {
            id: `P${String(projects.length + 1).padStart(3, "0")}`,
            name: form.name,
            status: form.status,
            budget: parseFloat(form.budget) || 0,
            spent: 0,
            startDate: form.startDate,
            endDate: form.endDate,
            assignedOfficials: form.assignedOfficials.split(",").map(s => s.trim()).filter(Boolean),
            phase: "Design",
        };
        setProjects([newP, ...projects]);
        setModalOpen(false);
        toast.success("Project created!");
    };

    const statusColors = { "In Progress": "border-l-blue-500", "Planning": "border-l-amber-400", "Completed": "border-l-green-500" } as Record<string, string>;

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Community Projects</h1>
                    <p className="text-slate-500 text-sm">{projects.length} projects · {projects.filter(p => p.status === "In Progress").length} active</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> New Project</Button>
            </div>

            <div className="flex gap-2">
                {["All", "Planning", "In Progress", "Completed"].map(s => (
                    <button key={s} onClick={() => setFilterStatus(s)} className={`text-xs px-4 py-2 rounded-xl font-semibold transition-all ${filterStatus === s ? "bg-blue-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>{s}</button>
                ))}
            </div>

            <div className="space-y-4">
                {filtered.map(proj => {
                    const pct = proj.budget > 0 ? Math.round((proj.spent / proj.budget) * 100) : 0;
                    return (
                        <div key={proj.id} className={`bg-white rounded-2xl border border-slate-100 border-l-4 ${statusColors[proj.status] || "border-l-slate-300"} shadow-card p-5 card-hover`}>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                        <FolderKanban className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-800">{proj.name}</div>
                                        <div className="text-xs text-slate-500">{proj.id} · Phase: {proj.phase}</div>
                                    </div>
                                </div>
                                <Badge status={proj.status} />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div>
                                    <div className="text-xs text-slate-500">Budget</div>
                                    <div className="font-semibold text-slate-700">{formatCurrency(proj.budget)}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Spent</div>
                                    <div className="font-semibold text-slate-700">{formatCurrency(proj.spent)}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Start Date</div>
                                    <div className="font-semibold text-slate-700">{formatDate(proj.startDate)}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">End Date</div>
                                    <div className="font-semibold text-slate-700">{formatDate(proj.endDate)}</div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                                    <span>Budget Utilization</span>
                                    <span className="font-semibold text-slate-700">{pct}%</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-2 rounded-full transition-all ${pct > 90 ? "bg-red-500" : pct > 70 ? "bg-amber-500" : "bg-blue-500"}`}
                                        style={{ width: `${Math.min(100, pct)}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 flex-wrap">
                                <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                                {proj.assignedOfficials.map(o => (
                                    <span key={o} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{o}</span>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create New Project" maxWidth="max-w-lg">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Project Name *</label>
                        <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Road Concreting - Rizal St." />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Status</label>
                            <Select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                                <option>Planning</option><option>In Progress</option><option>Completed</option>
                            </Select>
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Budget (₱) *</label>
                            <Input type="number" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} placeholder="0.00" />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Start Date</label>
                            <Input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">End Date</label>
                            <Input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Assigned Officials (comma-separated)</label>
                        <Input value={form.assignedOfficials} onChange={e => setForm({ ...form, assignedOfficials: e.target.value })} placeholder="Kagawad Santos, Kagawad Cruz" />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.name}>Create Project</Button>
                </div>
            </Modal>
        </div>
    );
}
