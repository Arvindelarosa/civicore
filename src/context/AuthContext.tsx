"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "superadmin" | "admin" | "resident";

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    barangay?: string;
    avatar?: string;
}

interface AuthContextType {
    user: AuthUser | null;
    login: (email: string, password: string, role: UserRole) => Promise<boolean>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: async () => false,
    logout: () => { },
    isLoading: false,
});

const MOCK_USERS: Record<string, AuthUser & { password: string }> = {
    "superadmin@smartbarangay.gov.ph": {
        id: "U001", name: "System Administrator", email: "superadmin@smartbarangay.gov.ph",
        role: "superadmin", password: "admin123",
    },
    "admin@brgy-stonino.gov.ph": {
        id: "U002", name: "Brgy. Captain Ramon Dela Vega", email: "admin@brgy-stonino.gov.ph",
        role: "admin", barangay: "Barangay Sto. Niño", password: "admin123",
    },
    "maria.santos@resident.gov.ph": {
        id: "U003", name: "Maria Santos", email: "maria.santos@resident.gov.ph",
        role: "resident", barangay: "Barangay Sto. Niño", password: "resident123",
    },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem("sb_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { }
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 800));
        const found = MOCK_USERS[email];
        if (found && found.password === password && found.role === role) {
            const { password: _, ...userObj } = found;
            setUser(userObj);
            localStorage.setItem("sb_user", JSON.stringify(userObj));
            setIsLoading(false);
            return true;
        }
        setIsLoading(false);
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("sb_user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
