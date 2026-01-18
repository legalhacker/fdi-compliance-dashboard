import { LayoutDashboard, FileText, Calendar, BarChart3, Settings, ShieldAlert } from 'lucide-react';
import { cn } from '../../utils/cn';

const NAV_ITEMS = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '#', active: true },
    { icon: FileText, label: 'Obligations', href: '#', active: false },
    { icon: Calendar, label: 'Deadlines', href: '#', active: false },
    { icon: BarChart3, label: 'Reports', href: '#', active: false },
    { icon: ShieldAlert, label: 'Incidents', href: '#', active: false },
    { icon: Settings, label: 'Settings', href: '#', active: false },
];

export function Sidebar() {
    return (
        <div className="w-64 bg-slate-900 h-screen flex flex-col text-slate-300 transition-all duration-300">
            <div className="h-16 flex items-center px-6 border-b border-slate-800">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
                    <FileText className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-white text-lg tracking-tight">FDI Comply</span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1">
                {NAV_ITEMS.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        className={cn(
                            "flex items-center px-3 py-2.5 rounded-lg transition-colors group",
                            item.active
                                ? "bg-slate-800 text-white"
                                : "hover:bg-slate-800/50 hover:text-white"
                        )}
                    >
                        <item.icon className={cn(
                            "w-5 h-5 mr-3 transition-colors",
                            item.active ? "text-emerald-500" : "text-slate-400 group-hover:text-emerald-400"
                        )} />
                        <span className="font-medium">{item.label}</span>
                    </a>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                        PL
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-white">Plant Director</p>
                        <p className="text-xs text-slate-500">Dong Nai Location</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
