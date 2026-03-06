"use client";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { mockResidents, mockHouseholds } from "@/data/mock";
import { User, MapPin, Phone, Calendar, Briefcase, Heart, Users } from "lucide-react";
import { Card, Badge, Button } from "@/components/ui";
import { formatDate, getInitials } from "@/lib/utils";

export default function ProfilePage() {
    const { user } = useAuth();

    const resident = mockResidents.find(r => r.fullname === user?.name) || mockResidents[0];
    const household = mockHouseholds.find(h => h.id === resident.householdId);
    const hsMembers = mockResidents.filter(r => r.householdId === resident.householdId);

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
                <p className="text-slate-500 text-sm">Manage your personal and household information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="md:col-span-1 space-y-4">
                    <Card className="text-center p-6">
                        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4">
                            {getInitials(resident.fullname)}
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">{resident.fullname}</h2>
                        <p className="text-slate-500 text-sm mb-3">{resident.id}</p>
                        <Badge status={resident.status} />
                        <div className="mt-6 pt-6 border-t border-slate-100 flex justify-center">
                            <Button variant="secondary" className="w-full justify-center">Edit Profile</Button>
                        </div>
                    </Card>
                </div>

                {/* Details & Household */}
                <div className="md:col-span-2 space-y-6">
                    <Card title="Personal Details">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                            <DetailItem icon={MapPin} label="Address" value={resident.address} />
                            <DetailItem icon={Phone} label="Contact Number" value={resident.contact} />
                            <DetailItem icon={Calendar} label="Birthdate" value={`${formatDate(resident.birthdate)} (Age ${resident.age})`} />
                            <DetailItem icon={User} label="Gender" value={resident.gender} />
                            <DetailItem icon={Heart} label="Civil Status" value={resident.civilStatus} />
                            <DetailItem icon={Briefcase} label="Occupation" value={resident.occupation} />
                        </div>
                    </Card>

                    {household && (
                        <Card title="Household Information" subtitle={`Household ID: ${household.id}`}>
                            <div className="mb-4 p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                                    <Users className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="font-semibold text-blue-900">Head of Family</div>
                                    <div className="text-sm text-blue-700 mb-1">{household.headOfFamily}</div>
                                    <div className="text-xs text-blue-600/70">{household.members} Registered Members</div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h4 className="text-sm font-semibold text-slate-700 border-b pb-2 mb-3">Members</h4>
                                {hsMembers.map(m => (
                                    <div key={m.id} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-bold">
                                                {getInitials(m.fullname)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-semibold text-slate-800">
                                                    {m.fullname} {m.fullname === resident.fullname && <span className="text-xs text-blue-600 font-normal ml-1">(You)</span>}
                                                </div>
                                                <div className="text-xs text-slate-500">{m.occupation} · Age {m.age}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}

function DetailItem({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <div className="flex gap-3">
            <div className="mt-0.5"><Icon className="w-4 h-4 text-slate-400" /></div>
            <div>
                <div className="text-xs text-slate-500 mb-0.5">{label}</div>
                <div className="text-sm font-medium text-slate-800">{value}</div>
            </div>
        </div>
    );
}
