"use client";
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mockServiceRequests, ServiceRequest } from "@/data/mock";
import { FileText, Plus, Search, ChevronRight } from "lucide-react";
import { Card, Badge, Button, Modal, Input, Select, Textarea } from "@/components/ui";
import { formatDate, formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

const DOCUMENT_TYPES = [
    { id: "Barangay Clearance", label: "Barangay Clearance", fee: "₱100.00", val: 100 },
    { id: "Certificate of Residency", label: "Certificate of Residency", fee: "₱80.00", val: 80 },
    { id: "Certificate of Indigency", label: "Certificate of Indigency", fee: "Free", val: 0 },
    { id: "Business Clearance", label: "Business Clearance", fee: "₱250.00", val: 250 },
];

export default function RequesstPage() {
    const { user } = useAuth();
    const [requests, setRequests] = useState(mockServiceRequests.filter(r => r.resident === user?.name));
    const [modalOpen, setModalOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({ type: "Barangay Clearance", purpose: "", notes: "" });

    const filtered = requests.filter(r => r.type.toLowerCase().includes(search.toLowerCase()) || r.status.toLowerCase().includes(search.toLowerCase()));

    const handleRequest = () => {
        const fee = DOCUMENT_TYPES.find(d => d.label === form.type)?.val || 0;
        const newReq: ServiceRequest = {
            id: `SRT${String(requests.length + 100).padStart(3, "0")}`,
            residentId: "R000",
            resident: user?.name || "Resident",
            type: form.type,
            status: "Pending",
            purpose: form.purpose,
            date: new Date().toISOString().split("T")[0],
            approvedBy: null,
            fee,
        };
        setRequests([newReq, ...requests]);
        setModalOpen(false);
        setForm({ type: "Barangay Clearance", purpose: "", notes: "" });
        toast.success("Request submitted successfully!");
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">My Requests</h1>
                    <p className="text-slate-500 text-sm">Request and track official barangay documents</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> New Request</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-4">
                    <Card className="bg-gradient-to-br from-blue-700 to-blue-500 text-white border-0 shadow-lg">
                        <h3 className="font-bold flex items-center gap-2 mb-2"><FileText className="w-5 h-5" /> Active Requests</h3>
                        <div className="text-4xl font-black mb-1">{requests.filter(r => r.status === "Pending" || r.status === "Processing").length}</div>
                        <p className="text-blue-100 text-sm">Currently being processed</p>
                    </Card>

                    <Card title="Document Fees">
                        <div className="space-y-3">
                            {DOCUMENT_TYPES.map(doc => (
                                <div key={doc.id} className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                                    <span className="text-sm font-medium text-slate-700">{doc.label}</span>
                                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${doc.val === 0 ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>
                                        {doc.fee}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                <div className="md:col-span-2 space-y-4">
                    <Card>
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search requests..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none" />
                        </div>

                        {filtered.length === 0 ? (
                            <div className="py-12 text-center text-slate-500 text-sm">No requests found.</div>
                        ) : (
                            <div className="space-y-3">
                                {filtered.map(req => (
                                    <div key={req.id} className="border border-slate-100 rounded-2xl p-4 hover:shadow-md transition-shadow">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <div className="font-bold text-slate-800 text-lg">{req.type}</div>
                                                <div className="text-xs text-slate-500">ID: {req.id} · Filed on {formatDate(req.date)}</div>
                                            </div>
                                            <Badge status={req.status} />
                                        </div>
                                        <div className="text-sm text-slate-600 my-3">
                                            <span className="font-medium text-slate-700">Purpose:</span> {req.purpose}
                                        </div>

                                        {/* Status Tracker */}
                                        <div className="mt-4 pt-4 border-t border-slate-50">
                                            <div className="flex items-center text-xs">
                                                <StatusStep label="Submitted" active={true} />
                                                <div className={`h-0.5 flex-1 mx-2 rounded ${req.status !== "Pending" ? "bg-blue-500" : "bg-slate-200"}`} />
                                                <StatusStep label="Processing" active={req.status === "Processing" || req.status === "Approved"} />
                                                <div className={`h-0.5 flex-1 mx-2 rounded ${req.status === "Approved" ? "bg-green-500" : "bg-slate-200"}`} />
                                                <StatusStep label={req.status === "Rejected" ? "Rejected" : "Ready"} active={req.status === "Approved" || req.status === "Rejected"} isError={req.status === "Rejected"} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Request Document" maxWidth="max-w-md">
                <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-sm text-blue-800 flex gap-2">
                        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <p>Ensure your profile information is up-to-date before requesting documents.</p>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Document Type *</label>
                        <Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                            {DOCUMENT_TYPES.map(d => <option key={d.id} value={d.id}>{d.label} - {d.fee}</option>)}
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Purpose of Request *</label>
                        <Input value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} placeholder="e.g. For employment, ID application" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Additional Notes (Optional)</label>
                        <Textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any specific details..." rows={3} />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleRequest} disabled={!form.purpose}>Submit Request</Button>
                </div>
            </Modal>
        </div>
    );
}

function StatusStep({ label, active, isError }: { label: string, active: boolean, isError?: boolean }) {
    const colorClass = isError ? "bg-red-500 text-white" : active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400";
    return (
        <div className="flex flex-col items-center gap-1 w-16 text-center">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-colors ${colorClass}`}>
                {active ? "✓" : ""}
            </div>
            <span className={`text-[10px] font-medium leading-tight ${active ? (isError ? "text-red-600" : "text-blue-700") : "text-slate-400"}`}>{label}</span>
        </div>
    );
}
