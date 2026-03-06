"use client";
import React, { useState } from "react";
import { Plus, Building2, Search } from "lucide-react";
import { Card, Button, Badge, Modal, Input } from "@/components/ui";
import { mockBarangays } from "@/data/mock";
import { formatNumber } from "@/lib/utils";
import toast from "react-hot-toast";

export default function BarangaysPage() {
    const [barangays, setBarangays] = useState(mockBarangays);
    const [search, setSearch] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: "", municipality: "", province: "", captain: "" });

    const filtered = barangays.filter(b =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.municipality.toLowerCase().includes(search.toLowerCase())
    );

    const handleAdd = () => {
        setBarangays([...barangays, { id: `B00${barangays.length + 1}`, ...form, population: 0, established: new Date().getFullYear().toString() }]);
        setModalOpen(false);
        setForm({ name: "", municipality: "", province: "", captain: "" });
        toast.success("Barangay registered!");
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Barangay Management</h1>
                    <p className="text-slate-500 text-sm">{barangays.length} barangays on the platform</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Add Barangay</Button>
            </div>

            <Card>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search barangays..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none" />
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map(b => (
                    <div key={b.id} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 card-hover">
                        <div className="flex items-start gap-3 mb-4">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center">
                                <Building2 className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-slate-800">{b.name}</div>
                                <div className="text-xs text-slate-500">{b.municipality}, {b.province}</div>
                            </div>
                            <Badge status="Active" />
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            <div className="bg-blue-50 rounded-xl p-3 text-center">
                                <div className="text-xl font-bold text-blue-700">{formatNumber(b.population)}</div>
                                <div className="text-xs text-blue-600">Population</div>
                            </div>
                            <div className="bg-green-50 rounded-xl p-3 text-center">
                                <div className="text-xl font-bold text-green-700">{b.established}</div>
                                <div className="text-xs text-green-600">Established</div>
                            </div>
                        </div>
                        <div className="text-xs text-slate-500">👑 {b.captain}</div>
                    </div>
                ))}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Register New Barangay">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Barangay Name *</label>
                        <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Barangay Sto. Niño" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Municipality *</label>
                            <Input value={form.municipality} onChange={e => setForm({ ...form, municipality: e.target.value })} placeholder="e.g. Quezon City" />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Province *</label>
                            <Input value={form.province} onChange={e => setForm({ ...form, province: e.target.value })} placeholder="e.g. Metro Manila" />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Barangay Captain</label>
                        <Input value={form.captain} onChange={e => setForm({ ...form, captain: e.target.value })} placeholder="Hon. Full Name" />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.name || !form.municipality}>Register</Button>
                </div>
            </Modal>
        </div>
    );
}
