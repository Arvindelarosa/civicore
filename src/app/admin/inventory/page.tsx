"use client";
import React, { useState } from "react";
import { Search, Plus, Package } from "lucide-react";
import { Card, Badge, Button, Modal, Input, Select, EmptyState } from "@/components/ui";
import { mockInventory, Inventory } from "@/data/mock";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function InventoryPage() {
    const [items, setItems] = useState<Inventory[]>(mockInventory);
    const [search, setSearch] = useState("");
    const [filterCat, setFilterCat] = useState("All");
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState({ name: "", category: "Equipment", quantity: "", condition: "Good", assignedTo: "" });

    const categories = ["All", ...Array.from(new Set(items.map(i => i.category)))];
    const filtered = items.filter(i =>
        (filterCat === "All" || i.category === filterCat) &&
        i.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleAdd = () => {
        const newItem: Inventory = {
            id: `INV${String(items.length + 1).padStart(3, "0")}`,
            name: form.name,
            category: form.category,
            quantity: parseInt(form.quantity) || 0,
            condition: form.condition,
            assignedTo: form.assignedTo,
            lastUpdated: new Date().toISOString().split("T")[0],
        };
        setItems([newItem, ...items]);
        setModalOpen(false);
        setForm({ name: "", category: "Equipment", quantity: "", condition: "Good", assignedTo: "" });
        toast.success("Item added to inventory!");
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Inventory & Assets</h1>
                    <p className="text-slate-500 text-sm">{items.length} total items tracked</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Add Item</Button>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 outline-none" />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {categories.map(c => (
                            <button key={c} onClick={() => setFilterCat(c)} className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-all ${filterCat === c ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{c}</button>
                        ))}
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.length === 0 ? (
                    <div className="col-span-3"><EmptyState icon={Package} title="No items found" description="Try adjusting your search or filter." /></div>
                ) : filtered.map(item => (
                    <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-card p-5 card-hover">
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                <div className="font-semibold text-slate-800">{item.name}</div>
                                <div className="text-xs text-slate-500 mt-0.5">{item.id} · {item.category}</div>
                            </div>
                            <Badge status={item.condition} />
                        </div>
                        <div className="flex items-center gap-4 mb-3">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-slate-800">{item.quantity}</div>
                                <div className="text-xs text-slate-500">Quantity</div>
                            </div>
                            <div className="flex-1 bg-slate-100 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full ${item.condition === "Good" ? "bg-green-500" : item.condition === "Fair" ? "bg-amber-500" : "bg-red-500"}`}
                                    style={{ width: `${Math.min(100, (item.quantity / 500) * 100)}%` }}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>📍 {item.assignedTo}</span>
                            <span>Updated {formatDate(item.lastUpdated)}</span>
                        </div>
                    </div>
                ))}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Inventory Item">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Item Name *</label>
                        <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Plastic Chairs" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Category</label>
                            <Select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                {["Equipment", "Furniture", "Medical", "Relief", "Electronics", "Security", "Other"].map(c => <option key={c}>{c}</option>)}
                            </Select>
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-slate-600 block mb-1">Quantity *</label>
                            <Input type="number" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} placeholder="0" />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Condition</label>
                        <Select value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })}>
                            <option>Good</option><option>Fair</option><option>Poor</option>
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Assigned To</label>
                        <Input value={form.assignedTo} onChange={e => setForm({ ...form, assignedTo: e.target.value })} placeholder="e.g. Barangay Hall" />
                    </div>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd} disabled={!form.name || !form.quantity}>Add Item</Button>
                </div>
            </Modal>
        </div>
    );
}
