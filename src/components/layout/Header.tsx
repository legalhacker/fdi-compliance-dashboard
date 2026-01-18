import { Bell, UserCircle } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import type { UserRole } from '../../types';

export function Header() {
    const { currentRole, setRole } = useRole();

    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-slate-800">Overview</h1>
            </div>

            <div className="flex items-center space-x-6">
                {/* Role Switcher for Demo */}
                <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
                    <span className="text-xs font-semibold text-slate-500 uppercase">View As:</span>
                    <select
                        value={currentRole}
                        onChange={(e) => setRole(e.target.value as UserRole)}
                        className="bg-transparent text-sm font-medium text-slate-700 focus:outline-none cursor-pointer"
                    >
                        <option value="HQ_VIEWER">HQ Viewer</option>
                        <option value="LEGAL_MANAGER">Legal Manager</option>
                        <option value="PLANT_DIRECTOR">Plant Director</option>
                        <option value="HR_EHS">HR / EHS</option>
                        <option value="AUDITOR">Auditor</option>
                    </select>
                </div>

                <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                </button>

                <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
                    <UserCircle className="w-8 h-8 text-slate-400" />
                </div>
            </div>
        </header>
    );
}
