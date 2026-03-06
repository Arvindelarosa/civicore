"use client";
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mockIncidents, Incident } from "@/data/mock";
import { AlertTriangle, Plus, Search, Image as ImageIcon } from "lucide-react";
import { Card, Badge, Button, Modal, Input, Select, Textarea } from "@/components/ui";
import { formatDate, getSeverityColor } from "@/lib/utils";
import toast from "react-hot-toast";

export default function IncidentsPage() {
    const { user } = useAuth();
    const [incidents, setIncidents] = useState(mockIncidents.filter(i => i.reporter === user?.name));
    const [modalOpen, setModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({ type: "Complaint", description: "", severity: "Low", date: new Date().toISOString().split("T")[0] });

    const filtered = incidents.filter(i => i.type.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()));

    const handleSubmit = () => {
        const newInc: Incident = {
            id: `INC${String(incidents.length + 100).padStart(3, "0")}`,
            residentId: "R000",
            reporter: user?.name || "Resident",
            type: form.type,
            description: form.description,
            status: "Open",
            date: form.date,
            adminNotes: "",
            severity: form.severity as "Low" | "Medium" | "High",
        };
        setIncidents([newInc, ...incidents]);
        setModalOpen(false);
        setForm({ type: "Complaint", description: "", severity: "Low", date: new Date().toISOString().split("T")[0] });
        toast.success("Incident reported successfully! The barangay will review it shortly.");
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Report an Incident</h1>
                    <p className="text-slate-500 text-sm">Submit complaints, disputes, or safety concerns to the barangay</p>
                </div>
                <Button onClick={() => setModalOpen(true)} variant="danger"><Plus className="w-4 h-4" /> File New Report</Button>
            </div>

            <Card>
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search your reports..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-400 outline-none" />
                </div>

                {filtered.length === 0 ? (
                    <div className="py-12 text-center text-slate-500 text-sm flex flex-col items-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-3"><AlertTriangle className="w-8 h-8 text-slate-300" /></div>
                        No incident reports found.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filtered.map(inc => (
                            <div key={inc.id} className="border border-slate-100 rounded-2xl p-5 hover:border-red-100 hover:shadow-sm transition-all relative overflow-hidden">
                                <div className={`absolute left-0 top-0 bottom-0 w-1 ${inc.severity === "High" ? "bg-red-500" : inc.severity === "Medium" ? "bg-amber-500" : "bg-blue-500"}`} />
                                <div className="flex justify-between items-start mb-3 pl-3">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-slate-800 text-lg">{inc.type}</h3>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${getSeverityColor(inc.severity)}`}>{inc.severity}</span>
                                        </div>
                                        <div className="text-xs text-slate-500">Case ID: {inc.id} · Filed on {formatDate(inc.date)}</div>
                                    </div>
                                    <Badge status={inc.status} />
                                </div>
                                <div className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl mb-4 ml-3 border border-slate-100">
                                    {inc.description}
                                </div>

                                {inc.adminNotes && (
                                    <div className="ml-3 p-3 bg-blue-50 border border-blue-100 rounded-xl">
                                        <div className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            Barangay Response
                                        </div>
                                        <p className="text-sm text-blue-900">{inc.adminNotes}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="File Incident Report" maxWidth="max-w-md">
                <div className="space-y-4">
                    <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-sm text-red-800 mb-4">
                        <strong>Emergency?</strong> If this is a life-threatening emergency, please call 911 or your local emergency hotline immediately.
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Incident Type *</label>
                            <Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                                <option>Complaint</option>
                                <option>Dispute</option>
                                <option>Noise Complaint</option>
                                <option>Safety Incident</option>
                                <option>Vandalism</option>
                                <option>Other</option>
                            </Select>
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Severity Level</label>
                            <Select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>
                                <option value="Low">Low (Non-urgent)</option>
                                <option value="Medium">Medium (Concerning)</option>
                                <option value="High">High (Immediate attention)</option>
                            </Select>
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Date of Incident *</label>
                        <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Detailed Description *</label>
                        <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe what happened, location, and involved parties..." rows={5} />
                    </div>
                    <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50 hover:border-blue-400 transition-colors">
                        <ImageIcon className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                        <div className="text-sm font-medium text-slate-700">Attach Evidence (Optional)</div>
                        <div className="text-xs text-slate-500 mt-1">Photos, documents, or screenshots</div>
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button variant="danger" onClick={handleSubmit} disabled={!form.description}>Submit Report</Button>
                </div>
            </Modal>
        </div>
    );
}
