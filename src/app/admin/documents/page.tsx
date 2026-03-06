"use client";
import React, { useState } from "react";
import { FileText, Download, Eye, Printer } from "lucide-react";
import { Card, Button, Modal, Select, Input } from "@/components/ui";
import { mockResidents } from "@/data/mock";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

const DOCUMENT_TYPES = [
    { id: "clearance", label: "Barangay Clearance", description: "Certification of good standing in the community", fee: "₱100.00" },
    { id: "residency", label: "Certificate of Residency", description: "Proof of residence in the barangay", fee: "₱80.00" },
    { id: "indigency", label: "Certificate of Indigency", description: "For residents needing financial assistance", fee: "Free" },
    { id: "business", label: "Business Clearance", description: "Permit for business operation in the barangay", fee: "₱250.00" },
    { id: "permit", label: "Community Permit", description: "General barangay permit for community activities", fee: "₱50.00" },
];

const BARANGAY_INFO = {
    name: "Barangay Sto. Niño",
    municipality: "Quezon City",
    province: "Metro Manila",
    captain: "Hon. Ramon Dela Vega",
    secretary: "Maria Corazon Santos",
    treasurer: "Jose Eduardo Ramos",
};

export default function DocumentsPage() {
    const [selectedType, setSelectedType] = useState(DOCUMENT_TYPES[0]);
    const [selectedResident, setSelectedResident] = useState(mockResidents[0].id);
    const [purpose, setPurpose] = useState("");
    const [previewOpen, setPreviewOpen] = useState(false);

    const resident = mockResidents.find(r => r.id === selectedResident) ?? mockResidents[0];

    const handleGenerate = () => {
        toast.success(`${selectedType.label} generated! Opening preview...`);
        setPreviewOpen(true);
    };

    const handleDownload = () => {
        toast.success("Document downloaded as PDF!");
    };

    const today = formatDate(new Date().toISOString().split("T")[0]);

    return (
        <div className="space-y-5">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Document Generation</h1>
                <p className="text-slate-500 text-sm">Generate official barangay documents with auto-filled resident information</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                {/* Document Builder */}
                <div className="xl:col-span-1 space-y-4">
                    <Card title="Document Builder">
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-slate-600 block mb-2">Document Type</label>
                                <div className="space-y-2">
                                    {DOCUMENT_TYPES.map(dt => (
                                        <button
                                            key={dt.id}
                                            onClick={() => setSelectedType(dt)}
                                            className={`w-full text-left p-3 rounded-xl border transition-all text-sm ${selectedType.id === dt.id ? "border-blue-300 bg-blue-50 text-blue-800" : "border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700"}`}
                                        >
                                            <div className="font-semibold">{dt.label}</div>
                                            <div className="text-xs opacity-70 mt-0.5">{dt.fee}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-slate-600 block mb-1.5">Select Resident</label>
                                <Select value={selectedResident} onChange={e => setSelectedResident(e.target.value)}>
                                    {mockResidents.map(r => <option key={r.id} value={r.id}>{r.fullname}</option>)}
                                </Select>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-slate-600 block mb-1.5">Purpose</label>
                                <Input value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="e.g. Employment, School Enrollment" />
                            </div>

                            <Button className="w-full justify-center" onClick={handleGenerate}>
                                <FileText className="w-4 h-4" /> Generate Document
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Document Preview */}
                <div className="xl:col-span-2">
                    <Card title="Document Preview" action={
                        <div className="flex gap-2">
                            <Button size="sm" variant="secondary" onClick={() => toast.success("Printing...")}><Printer className="w-3.5 h-3.5" />Print</Button>
                            <Button size="sm" onClick={handleDownload}><Download className="w-3.5 h-3.5" />Download PDF</Button>
                        </div>
                    }>
                        {/* Simulated official document */}
                        <div className="border-2 border-slate-200 rounded-xl p-8 bg-white min-h-[500px] font-serif relative" style={{ fontFamily: "Georgia, serif" }}>
                            {/* Header */}
                            <div className="text-center border-b-2 border-slate-800 pb-4 mb-6">
                                <div className="flex items-center justify-center gap-4 mb-3">
                                    <div className="w-16 h-16 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold text-xl border-4 border-blue-900">PH</div>
                                    <div>
                                        <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">Republic of the Philippines</div>
                                        <div className="text-xs text-slate-500">City of Quezon · Metro Manila</div>
                                        <div className="text-lg font-bold text-slate-800 mt-1">{BARANGAY_INFO.name}</div>
                                    </div>
                                    <div className="w-16 h-16 rounded-full bg-green-700 flex items-center justify-center text-white font-bold text-xl border-4 border-green-900">QC</div>
                                </div>
                                <div className="text-2xl font-bold text-blue-900 mt-2 tracking-widest uppercase">{selectedType.label}</div>
                            </div>

                            {/* Body */}
                            <div className="text-sm leading-relaxed text-slate-800 space-y-4">
                                <p>To Whom It May Concern:</p>
                                <p>
                                    This is to certify that <strong>{resident.fullname}</strong>, {resident.age} years of age,{" "}
                                    {resident.civilStatus}, residing at <strong>{resident.address}</strong>, {BARANGAY_INFO.name},{" "}
                                    {BARANGAY_INFO.municipality}, {BARANGAY_INFO.province}, is a bonafide resident of this barangay.
                                </p>
                                {selectedType.id === "clearance" && (
                                    <p>
                                        This further certifies that the above-named person is of good moral character, law-abiding,
                                        and has no derogatory record on file in this office as of the date of issuance of this document.
                                    </p>
                                )}
                                {selectedType.id === "indigency" && (
                                    <p>
                                        This further certifies that the above-named person belongs to an indigent family and is being
                                        certified for the purpose of availing government assistance and social services.
                                    </p>
                                )}
                                <p>
                                    This certification is being issued upon the request of the above-named person for {purpose || "[purpose not specified]"}.
                                </p>
                            </div>

                            <div className="mt-10 flex justify-end">
                                <div className="text-center">
                                    <div className="border-t-2 border-slate-800 pt-2 w-56">
                                        <div className="font-bold text-slate-800">{BARANGAY_INFO.captain}</div>
                                        <div className="text-xs text-slate-500">Barangay Captain</div>
                                        <div className="text-xs text-slate-500">{BARANGAY_INFO.name}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute bottom-4 left-8 right-8 flex justify-between text-[10px] text-slate-400 border-t border-slate-100 pt-2">
                                <span>Doc No.: {Math.random().toString().slice(2, 8)}</span>
                                <span>Date: {today}</span>
                                <span>Not valid without official seal</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
