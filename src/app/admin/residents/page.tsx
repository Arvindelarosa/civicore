"use client";
import React, { useState } from "react";
import { Search, Plus, Filter, Eye, Edit, Trash2, Users } from "lucide-react";
import { Card, Badge, Button, Modal, Input, Select, EmptyState } from "@/components/ui";
import { mockResidents, Resident } from "@/data/mock";
import { formatDate, getInitials } from "@/lib/utils";
import toast from "react-hot-toast";

const CIVIL_STATUSES = ["Single", "Married", "Widowed", "Separated", "Annulled"];
const OCCUPATIONS = ["Teacher", "Driver", "Vendor", "Student", "Engineer", "Nurse", "Housewife", "Retired", "Freelancer", "Call Center Agent", "Carpenter", "Accountant", "Other"];

export default function ResidentsPage() {
    const [residents, setResidents] = useState<Resident[]>(mockResidents);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [viewResident, setViewResident] = useState<Resident | null>(null);
    const [form, setForm] = useState({ fullname: "", address: "", contact: "", birthdate: "", civilStatus: "Single", occupation: "", gender: "Male", householdId: "" });

    const filtered = residents.filter(r =>
        (filterStatus === "All" || r.status === filterStatus) &&
        (r.fullname.toLowerCase().includes(search.toLowerCase()) ||
            r.address.toLowerCase().includes(search.toLowerCase()) ||
            r.id.toLowerCase().includes(search.toLowerCase()))
    );

    const handleAdd = () => {
        const newR: Resident = {
            id: `R${String(residents.length + 1).padStart(3, "0")}`,
            ...form,
            age: new Date().getFullYear() - new Date(form.birthdate).getFullYear(),
            status: "Active",
            householdId: form.householdId || "H001",
        };
        setResidents([newR, ...residents]);
        setModalOpen(false);
        setForm({ fullname: "", address: "", contact: "", birthdate: "", civilStatus: "Single", occupation: "", gender: "Male", householdId: "" });
        toast.success("Resident added successfully!");
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Resident Management</h1>
                    <p className="text-slate-500 text-sm">{residents.length} total residents · {residents.filter(r => r.status === "Active").length} active</p>
                </div>
                <Button onClick={() => setModalOpen(true)}>
                    <Plus className="w-4 h-4" /> Add Resident
                </Button>
            </div>

            {/* Filters */}
            <Card className="p-4" title="">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search by name, address, or ID..."
                            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none"
                        />
                    </div>
                    <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full sm:w-40">
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </Select>
                </div>
            </Card>

            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                    { label: "Total", value: residents.length, color: "bg-blue-50 text-blue-700 border-blue-100" },
                    { label: "Active", value: residents.filter(r => r.status === "Active").length, color: "bg-green-50 text-green-700 border-green-100" },
                    { label: "Male", value: residents.filter(r => r.gender === "Male").length, color: "bg-sky-50 text-sky-700 border-sky-100" },
                    { label: "Female", value: residents.filter(r => r.gender === "Female").length, color: "bg-pink-50 text-pink-700 border-pink-100" },
                ].map(s => (
                    <div key={s.label} className={`rounded-xl border ${s.color} p-4 text-center`}>
                        <div className="text-2xl font-bold">{s.value}</div>
                        <div className="text-xs font-medium mt-0.5">{s.label} Residents</div>
                    </div>
                ))}
            </div>

            {/* Table */}
            <Card>
                {filtered.length === 0 ? (
                    <EmptyState icon={Users} title="No residents found" description="Try adjusting your search or filter." />
                ) : (
                    <div className="overflow-x-auto -m-6">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Resident</th>
                                    <th>Address</th>
                                    <th>Contact</th>
                                    <th>Civil Status</th>
                                    <th>Occupation</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(r => (
                                    <tr key={r.id}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                                    {getInitials(r.fullname)}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-slate-800">{r.fullname}</div>
                                                    <div className="text-xs text-slate-500">{r.id} · Age {r.age}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-slate-600">{r.address}</td>
                                        <td className="text-slate-600">{r.contact}</td>
                                        <td className="text-slate-600">{r.civilStatus}</td>
                                        <td className="text-slate-600">{r.occupation}</td>
                                        <td><Badge status={r.status} /></td>
                                        <td>
                                            <div className="flex items-center gap-1">
                                                <button onClick={() => setViewResident(r)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View"><Eye className="w-4 h-4" /></button>
                                                <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors" title="Edit"><Edit className="w-4 h-4" /></button>
                                                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" title="Remove"><Trash2 className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            {/* Add Resident Modal */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New Resident" maxWidth="max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Full Name *</label>
                        <Input value={form.fullname} onChange={e => setForm({ ...form, fullname: e.target.value })} placeholder="Juan dela Cruz" required />
                    </div>
                    <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Address *</label>
                        <Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="123 Rizal St., Barangay Sto. Niño" required />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Contact Number</label>
                        <Input value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} placeholder="09XXXXXXXXX" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Birthdate *</label>
                        <Input type="date" value={form.birthdate} onChange={e => setForm({ ...form, birthdate: e.target.value })} required />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Civil Status</label>
                        <Select value={form.civilStatus} onChange={e => setForm({ ...form, civilStatus: e.target.value })}>
                            {CIVIL_STATUSES.map(s => <option key={s}>{s}</option>)}
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Gender</label>
                        <Select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Occupation</label>
                        <Select value={form.occupation} onChange={e => setForm({ ...form, occupation: e.target.value })}>
                            <option value="">Select occupation</option>
                            {OCCUPATIONS.map(o => <option key={o}>{o}</option>)}
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Household ID</label>
                        <Input value={form.householdId} onChange={e => setForm({ ...form, householdId: e.target.value })} placeholder="H001" />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.fullname || !form.birthdate}>Add Resident</Button>
                </div>
            </Modal>

            {/* View Resident Modal */}
            {viewResident && (
                <Modal open={!!viewResident} onClose={() => setViewResident(null)} title="Resident Profile" maxWidth="max-w-md">
                    <div className="flex flex-col items-center text-center mb-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center text-white text-2xl font-bold mb-3">
                            {getInitials(viewResident.fullname)}
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">{viewResident.fullname}</h3>
                        <Badge status={viewResident.status} className="mt-1" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Resident ID", value: viewResident.id },
                            { label: "Age", value: `${viewResident.age} years old` },
                            { label: "Gender", value: viewResident.gender },
                            { label: "Civil Status", value: viewResident.civilStatus },
                            { label: "Occupation", value: viewResident.occupation },
                            { label: "Contact", value: viewResident.contact },
                            { label: "Household", value: viewResident.householdId },
                            { label: "Birthdate", value: formatDate(viewResident.birthdate) },
                        ].map(item => (
                            <div key={item.label} className="bg-slate-50 rounded-xl p-3">
                                <div className="text-xs text-slate-500 mb-0.5">{item.label}</div>
                                <div className="text-sm font-semibold text-slate-700">{item.value}</div>
                            </div>
                        ))}
                        <div className="col-span-2 bg-slate-50 rounded-xl p-3">
                            <div className="text-xs text-slate-500 mb-0.5">Address</div>
                            <div className="text-sm font-semibold text-slate-700">{viewResident.address}</div>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}
