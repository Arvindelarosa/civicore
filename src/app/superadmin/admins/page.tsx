"use client";
import React, { useState } from "react";
import { Plus, UserCog } from "lucide-react";
import { Card, Button, Badge, Modal, Input, Select } from "@/components/ui";
import { mockUsers, mockBarangays } from "@/data/mock";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
    const [users, setUsers] = useState(mockUsers);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", role: "admin", barangay: "" });

    const handleAdd = () => {
        setUsers([...users, { id: `U${users.length + 1}`, ...form, status: "Active" }]);
        setModalOpen(false);
        toast.success("Admin user created!");
        setForm({ name: "", email: "", role: "admin", barangay: "" });
    };

    const roleColors: Record<string, string> = {
        superadmin: "bg-purple-100 text-purple-700",
        admin: "bg-blue-100 text-blue-700",
        resident: "bg-green-100 text-green-700",
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Admin Users</h1>
                    <p className="text-slate-500 text-sm">Manage platform administrators and their access</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Create Admin</Button>
            </div>

            <Card>
                <div className="overflow-x-auto -mx-6 -mb-6">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Barangay</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 text-white text-xs font-bold flex items-center justify-center">{u.name.charAt(0)}</div>
                                            <span className="font-medium text-slate-700">{u.name}</span>
                                        </div>
                                    </td>
                                    <td className="text-slate-500 text-xs">{u.email}</td>
                                    <td><span className={`text-xs font-semibold px-2 py-1 rounded-full ${roleColors[u.role] || "bg-gray-100 text-gray-600"}`}>{u.role}</span></td>
                                    <td className="text-slate-600">{u.barangay ?? "—"}</td>
                                    <td><Badge status={u.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Admin User">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Full Name *</label>
                        <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Email *</label>
                        <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="admin@barangay.gov.ph" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Role</label>
                        <Select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                            <option value="admin">Barangay Admin</option>
                            <option value="superadmin">Super Admin</option>
                        </Select>
                    </div>
                    {form.role === "admin" && (
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Assign Barangay</label>
                            <Select value={form.barangay} onChange={e => setForm({ ...form, barangay: e.target.value })}>
                                <option value="">Select barangay</option>
                                {mockBarangays.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
                            </Select>
                        </div>
                    )}
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.name || !form.email}>Create User</Button>
                </div>
            </Modal>
        </div>
    );
}
