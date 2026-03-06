"use client";
import React, { useState } from "react";
import { Search, Check, X, Clock, Eye, FileText } from "lucide-react";
import { Card, Badge, Button, Modal, Select } from "@/components/ui";
import { mockServiceRequests, ServiceRequest } from "@/data/mock";
import { formatDate, formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

export default function ServicesPage() {
    const [requests, setRequests] = useState<ServiceRequest[]>(mockServiceRequests);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [filterType, setFilterType] = useState("All");
    const [viewReq, setViewReq] = useState<ServiceRequest | null>(null);

    const filtered = requests.filter(r =>
        (filterStatus === "All" || r.status === filterStatus) &&
        (filterType === "All" || r.type === filterType) &&
        (r.resident.toLowerCase().includes(search.toLowerCase()) ||
            r.type.toLowerCase().includes(search.toLowerCase()) ||
            r.id.toLowerCase().includes(search.toLowerCase()))
    );

    const updateStatus = (id: string, status: string) => {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status, approvedBy: status === "Approved" ? "Admin" : r.approvedBy } : r));
        toast.success(`Request ${status.toLowerCase()}!`);
        setViewReq(null);
    };

    const counts = {
        total: requests.length,
        pending: requests.filter(r => r.status === "Pending").length,
        approved: requests.filter(r => r.status === "Approved").length,
        processing: requests.filter(r => r.status === "Processing").length,
    };

    return (
        <div className="space-y-5">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Community Services</h1>
                <p className="text-slate-500 text-sm">Manage and process service requests from residents</p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                    { label: "Total Requests", value: counts.total, color: "bg-slate-50 text-slate-700 border-slate-200" },
                    { label: "Pending", value: counts.pending, color: "bg-amber-50 text-amber-700 border-amber-200" },
                    { label: "Processing", value: counts.processing, color: "bg-blue-50 text-blue-700 border-blue-200" },
                    { label: "Approved", value: counts.approved, color: "bg-green-50 text-green-700 border-green-200" },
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
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search requests..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none" />
                    </div>
                    <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full sm:w-40">
                        <option value="All">All Status</option>
                        <option>Pending</option>
                        <option>Processing</option>
                        <option>Approved</option>
                        <option>Rejected</option>
                    </Select>
                    <Select value={filterType} onChange={e => setFilterType(e.target.value)} className="w-full sm:w-52">
                        <option value="All">All Types</option>
                        <option>Barangay Clearance</option>
                        <option>Certificate of Residency</option>
                        <option>Certificate of Indigency</option>
                        <option>Business Clearance</option>
                    </Select>
                </div>
            </Card>

            {/* Table */}
            <Card>
                <div className="overflow-x-auto -m-6">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Request ID</th>
                                <th>Resident</th>
                                <th>Type</th>
                                <th>Purpose</th>
                                <th>Fee</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(req => (
                                <tr key={req.id}>
                                    <td className="font-mono text-xs text-slate-500">{req.id}</td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">{req.resident.charAt(0)}</div>
                                            <span className="font-medium text-slate-700">{req.resident}</span>
                                        </div>
                                    </td>
                                    <td className="text-slate-600">{req.type}</td>
                                    <td className="text-slate-500 text-xs">{req.purpose}</td>
                                    <td className="font-semibold text-slate-700">{req.fee > 0 ? formatCurrency(req.fee) : <span className="text-green-600 text-xs font-medium">Free</span>}</td>
                                    <td className="text-slate-500 text-xs">{formatDate(req.date)}</td>
                                    <td><Badge status={req.status} /></td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            <button onClick={() => setViewReq(req)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View"><Eye className="w-4 h-4" /></button>
                                            {req.status === "Pending" && (
                                                <>
                                                    <button onClick={() => updateStatus(req.id, "Approved")} className="p-1.5 rounded-lg hover:bg-green-50 text-green-600 transition-colors" title="Approve"><Check className="w-4 h-4" /></button>
                                                    <button onClick={() => updateStatus(req.id, "Rejected")} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" title="Reject"><X className="w-4 h-4" /></button>
                                                    <button onClick={() => updateStatus(req.id, "Processing")} className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-600 transition-colors" title="In Process"><Clock className="w-4 h-4" /></button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* View Request Modal */}
            {viewReq && (
                <Modal open={!!viewReq} onClose={() => setViewReq(null)} title="Request Details" maxWidth="max-w-md">
                    <div className="space-y-3">
                        <div className="bg-blue-50 rounded-xl p-4 text-center">
                            <div className="text-lg font-bold text-blue-800">{viewReq.type}</div>
                            <div className="text-sm text-blue-600">{viewReq.id}</div>
                        </div>
                        {[
                            { label: "Resident", value: viewReq.resident },
                            { label: "Purpose", value: viewReq.purpose },
                            { label: "Fee", value: viewReq.fee > 0 ? formatCurrency(viewReq.fee) : "Free" },
                            { label: "Date Submitted", value: formatDate(viewReq.date) },
                            { label: "Status", value: viewReq.status },
                            { label: "Approved By", value: viewReq.approvedBy ?? "Pending" },
                        ].map(item => (
                            <div key={item.label} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                                <span className="text-xs text-slate-500">{item.label}</span>
                                <span className="text-sm font-semibold text-slate-700">{item.value}</span>
                            </div>
                        ))}
                    </div>
                    {viewReq.status === "Pending" && (
                        <div className="flex gap-3 mt-5">
                            <Button variant="success" className="flex-1" onClick={() => updateStatus(viewReq.id, "Approved")}><Check className="w-4 h-4" /> Approve</Button>
                            <Button variant="danger" className="flex-1" onClick={() => updateStatus(viewReq.id, "Rejected")}><X className="w-4 h-4" /> Reject</Button>
                        </div>
                    )}
                    {viewReq.status === "Approved" && (
                        <Button className="w-full mt-4" variant="secondary">
                            <FileText className="w-4 h-4" /> Generate Document
                        </Button>
                    )}
                </Modal>
            )}
        </div>
    );
}
