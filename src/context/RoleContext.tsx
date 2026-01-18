import { createContext, useContext, useState, type ReactNode } from 'react';
import type { UserRole } from '../types';

interface RoleContextType {
    currentRole: UserRole;
    setRole: (role: UserRole) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
    const [currentRole, setRole] = useState<UserRole>('LEGAL_MANAGER');

    return (
        <RoleContext.Provider value={{ currentRole, setRole }}>
            {children}
        </RoleContext.Provider>
    );
}

export function useRole() {
    const context = useContext(RoleContext);
    if (!context) throw new Error('useRole must be used within RoleProvider');
    return context;
}
