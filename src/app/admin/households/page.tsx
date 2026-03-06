"use client";
import React, { useState } from "react";
import { Home, Users, Plus } from "lucide-react";
import { Card, Button, Modal, Input } from "@/components/ui";
import { mockHouseholds, mockResidents } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";
import toast from "react-hot-toast";

export default function HouseholdsPage() {
    const [households] = useState(mockHouseholds);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ address: "", headOfFamily: "" });

    const handleAdd = () => {
        toast.success("Household registered!");
        setModalOpen(false);
        setForm({ address: "", headOfFamily: "" });
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Household Management</h1>
                    <p className="text-slate-500 text-sm">{households.length} registered households</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Add Household</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {households.map(h => {
                    const members = mockResidents.filter(r => r.householdId === h.id);
                    return (
                        <div key={h.id} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 card-hover">
                            <div className="flex items-start gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                                    <Home className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <div className="font-semibold text-slate-800">{h.id}</div>
                                    <div className="text-xs text-slate-500 mt-0.5">Head: {h.headOfFamily}</div>
                                </div>
                            </div>
                            <div className="text-xs text-slate-500 mb-3">📍 {h.address}</div>
                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="bg-blue-50 rounded-xl p-3 text-center">
                                    <div className="text-xl font-bold text-blue-700">{h.members}</div>
                                    <div className="text-xs text-blue-600">Members</div>
                                </div>
                                <div className="bg-green-50 rounded-xl p-3 text-center">
                                    <div className="text-sm font-bold text-green-700">{formatCurrency(h.monthlyIncome)}</div>
                                    <div className="text-xs text-green-600">Monthly Income</div>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1"><Users className="w-3 h-3" /> Members</div>
                                {members.slice(0, 3).map(m => (
                                    <div key={m.id} className="flex items-center gap-2 text-xs text-slate-600">
                                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-[10px] font-bold flex items-center justify-center">{m.fullname.charAt(0)}</div>
                                        <span>{m.fullname}</span>
                                        <span className="text-slate-400">·</span>
                                        <span className="text-slate-400">{m.occupation}</span>
                                    </div>
                                ))}
                                {members.length > 3 && <div className="text-xs text-blue-500 font-medium">+{members.length - 3} more members</div>}
                            </div>
                        </div>
                    );
                })}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Register New Household">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Address *</label>
                        <Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Street address" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Head of Family *</label>
                        <Input value={form.headOfFamily} onChange={e => setForm({ ...form, headOfFamily: e.target.value })} placeholder="Full name" />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.address || !form.headOfFamily}>Register</Button>
                </div>
            </Modal>
        </div>
    );
}
