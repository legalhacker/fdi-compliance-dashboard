import { ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import type { Incident } from '../../data/mockData';
import { cn } from '../../utils/cn';

interface IncidentLogProps {
    incidents: Incident[];
}

export function IncidentLog({ incidents }: IncidentLogProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 mb-0">
                <h3 className="font-semibold text-slate-800 flex items-center">
                    <ShieldAlert className="w-5 h-5 mr-2 text-slate-500" />
                    Recent Inspections & Incidents
                </h3>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Authority</th>
                            <th className="px-6 py-3">Findings</th>
                            <th className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {incidents.map((inc) => (
                            <tr key={inc.id} className="hover:bg-slate-50/50">
                                <td className="px-6 py-4 text-slate-600 font-medium whitespace-nowrap">{inc.date}</td>
                                <td className="px-6 py-4 text-slate-700 font-semibold">{inc.authority}</td>
                                <td className="px-6 py-4 text-slate-600 max-w-md truncate">{inc.findings}</td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "inline-flex items-center px-2 py-1 rounded-full text-xs font-bold capitalize",
                                        inc.status === 'OPEN' ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"
                                    )}>
                                        {inc.status === 'OPEN' ? <Clock className="w-3 h-3 mr-1" /> : <CheckCircle2 className="w-3 h-3 mr-1" />}
                                        {inc.status.toLowerCase()}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {incidents.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-slate-400 italic">No recent incidents recorded.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
