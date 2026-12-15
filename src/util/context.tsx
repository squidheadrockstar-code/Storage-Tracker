// function initSession(username: string) {}

import { createContext, ReactNode, useState } from "react";

export interface User {
    id: number;
    name: string;
}

interface AuthContextType {
    user: User | null;
    login: (userData: User) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)

    function login(userData: User) {
        setUser(userData)
    }

    function logout() {
        setUser(null)
    }
    
    return (
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}