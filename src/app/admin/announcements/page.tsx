"use client";
import React, { useState } from "react";
import { Plus, Megaphone, Bell, AlertTriangle, Calendar } from "lucide-react";
import { Card, Button, Modal, Input, Select, Textarea } from "@/components/ui";
import { mockAnnouncements, Announcement } from "@/data/mock";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

const TYPE_ICONS: Record<string, React.ReactNode> = {
    Alert: <AlertTriangle className="w-4 h-4 text-red-500" />,
    Event: <Calendar className="w-4 h-4 text-blue-500" />,
    Announcement: <Bell className="w-4 h-4 text-amber-500" />,
};

const TYPE_COLORS: Record<string, string> = {
    Alert: "border-red-200 bg-red-50",
    Event: "border-blue-200 bg-blue-50",
    Announcement: "border-amber-200 bg-amber-50",
};

export default function AnnouncementsPage() {
    const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
    const [modalOpen, setModalOpen] = useState(false);
    const [filterType, setFilterType] = useState("All");
    const [form, setForm] = useState({ title: "", body: "", type: "Announcement", urgent: false });

    const filtered = filterType === "All" ? announcements : announcements.filter(a => a.type === filterType);

    const handlePost = () => {
        const newA: Announcement = {
            id: `A${String(announcements.length + 1).padStart(3, "0")}`,
            title: form.title,
            body: form.body,
            type: form.type,
            urgent: form.urgent,
            date: new Date().toISOString().split("T")[0],
            audience: "All",
        };
        setAnnouncements([newA, ...announcements]);
        setModalOpen(false);
        setForm({ title: "", body: "", type: "Announcement", urgent: false });
        toast.success("Announcement posted!");
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Announcements</h1>
                    <p className="text-slate-500 text-sm">{announcements.length} total posts</p>
                </div>
                <Button onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Post Announcement</Button>
            </div>

            <div className="flex gap-2">
                {["All", "Announcement", "Alert", "Event"].map(t => (
                    <button key={t} onClick={() => setFilterType(t)} className={`text-xs px-4 py-2 rounded-xl font-semibold transition-all ${filterType === t ? "bg-blue-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"}`}>{t}</button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map(ann => (
                    <div key={ann.id} className={`rounded-2xl border p-5 card-hover ${TYPE_COLORS[ann.type] || "border-slate-100 bg-white"}`}>
                        <div className="flex items-start gap-3 mb-3">
                            <div className="mt-0.5">{TYPE_ICONS[ann.type] || <Bell className="w-4 h-4 text-slate-400" />}</div>
                            <div className="flex-1">
                                {ann.urgent && (
                                    <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full block w-fit mb-1">⚠ URGENT</span>
                                )}
                                <div className="font-semibold text-slate-800 leading-snug">{ann.title}</div>
                                <div className="text-xs text-slate-500 mt-0.5">{ann.type} · {formatDate(ann.date)}</div>
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{ann.body}</p>
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/60">
                            <span className="text-xs text-slate-500">Audience: {ann.audience}</span>
                            <button className="text-xs text-red-500 hover:underline" onClick={() => {
                                setAnnouncements(prev => prev.filter(a => a.id !== ann.id));
                                toast.success("Announcement removed");
                            }}>Remove</button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Post New Announcement" maxWidth="max-w-lg">
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Title *</label>
                        <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Announcement title" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Type</label>
                        <Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                            <option>Announcement</option>
                            <option>Alert</option>
                            <option>Event</option>
                        </Select>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-slate-600 block mb-1">Body / Content *</label>
                        <Textarea value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} placeholder="Write the announcement content here..." rows={5} />
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={form.urgent} onChange={e => setForm({ ...form, urgent: e.target.checked })} className="w-4 h-4 rounded accent-red-500" />
                        <span className="text-sm font-medium text-slate-700">Mark as Urgent</span>
                    </label>
                </div>
                <div className="flex gap-3 mt-6 justify-end">
                    <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                    <Button onClick={handlePost} disabled={!form.title || !form.body}>Post Announcement</Button>
                </div>
            </Modal>
        </div>
    );
}
