"use client";
import React, { useState } from "react";
import { Search, AlertTriangle, Eye, MessageSquare, CheckCircle } from "lucide-react";
import { Card, Badge, Button, Modal, Select, Textarea } from "@/components/ui";
import { mockIncidents, Incident } from "@/data/mock";
import { formatDate, getSeverityColor } from "@/lib/utils";
import toast from "react-hot-toast";

export default function IncidentsPage() {
    const [incidents, setIncidents] = useState<Incident[]>(mockIncidents);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [viewInc, setViewInc] = useState<Incident | null>(null);
    const [notes, setNotes] = useState("");

    const filtered = incidents.filter(i =>
        (filterStatus === "All" || i.status === filterStatus) &&
        (i.reporter.toLowerCase().includes(search.toLowerCase()) ||
            i.type.toLowerCase().includes(search.toLowerCase()) ||
            i.id.toLowerCase().includes(search.toLowerCase()))
    );

    const updateIncident = (id: string, updates: Partial<Incident>) => {
        setIncidents(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
        toast.success("Incident updated!");
        setViewInc(null);
    };

    return (
        <div className="space-y-5">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Incident Reports</h1>
                <p className="text-slate-500 text-sm">Manage community incident reports and case resolutions</p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                    { label: "Total", value: incidents.length, color: "bg-slate-50 text-slate-700 border-slate-200" },
                    { label: "Open", value: incidents.filter(i => i.status === "Open").length, color: "bg-amber-50 text-amber-700 border-amber-200" },
                    { label: "Investigating", value: incidents.filter(i => i.status === "Under Investigation").length, color: "bg-blue-50 text-blue-700 border-blue-200" },
                    { label: "Resolved", value: incidents.filter(i => i.status === "Resolved").length, color: "bg-green-50 text-green-700 border-green-200" },
                ].map(s => (
                    <div key={s.label} className={`rounded-xl border ${s.color} p-4 text-center`}>
                        <div className="text-2xl font-bold">{s.value}</div>
                        <div className="text-xs font-medium mt-0.5">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <Card>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search incidents..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none" />
                    </div>
                    <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-40">
                        <option value="All">All Status</option>
                        <option>Open</option>
                        <option>Under Investigation</option>
                        <option>Resolved</option>
                    </Select>
                </div>
            </Card>

            {/* Incident cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map(inc => (
                    <div key={inc.id} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 hover:shadow-card-hover transition-all">
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                    <AlertTriangle className="w-5 h-5 text-red-500" />
                                </div>
                                <div>
                                    <div className="font-semibold text-slate-800">{inc.type}</div>
                                    <div className="text-xs text-slate-500">{inc.id} · {formatDate(inc.date)}</div>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <Badge status={inc.status} />
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${getSeverityColor(inc.severity)}`}>{inc.severity} Severity</span>
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 mb-3 line-clamp-2">{inc.description}</p>
                        <div className="flex items-center justify-between">
                            <div className="text-xs text-slate-500">Reported by: <span className="font-medium text-slate-700">{inc.reporter}</span></div>
                            <button onClick={() => { setViewInc(inc); setNotes(inc.adminNotes); }} className="flex items-center gap-1.5 text-xs text-blue-600 font-medium hover:underline">
                                <Eye className="w-3.5 h-3.5" /> Manage
                            </button>
                        </div>
                        {inc.adminNotes && (
                            <div className="mt-3 p-2.5 bg-blue-50 rounded-lg text-xs text-blue-800 border border-blue-100">
                                <span className="font-semibold">Admin Note:</span> {inc.adminNotes}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* View/Manage Incident Modal */}
            {viewInc && (
                <Modal open={!!viewInc} onClose={() => setViewInc(null)} title="Incident Management" maxWidth="max-w-lg">
                    <div className="space-y-4">
                        <div className="bg-red-50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-red-800">{viewInc.type}</span>
                                <Badge status={viewInc.status} />
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${getSeverityColor(viewInc.severity)}`}>{viewInc.severity}</span>
                            </div>
                            <p className="text-sm text-red-700">{viewInc.description}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Reporter</span>
                            <span className="font-semibold text-slate-700">{viewInc.reporter}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Date Filed</span>
                            <span className="font-semibold text-slate-700">{formatDate(viewInc.date)}</span>
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1.5"><MessageSquare className="inline w-3.5 h-3.5 mr-1" />Admin Investigation Notes</label>
                            <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Enter investigation notes, findings, or actions taken..." rows={4} />
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={() => updateIncident(viewInc.id, { status: "Under Investigation", adminNotes: notes })} variant="secondary" className="flex-1">Set Under Investigation</Button>
                            <Button onClick={() => updateIncident(viewInc.id, { status: "Resolved", adminNotes: notes })} variant="success" className="flex-1">
                                <CheckCircle className="w-4 h-4" /> Mark Resolved
                            </Button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}
