import type { LawChange } from '../../types';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import { cn } from '../../utils/cn';

interface LawChangeImpactProps {
    changes: LawChange[];
}

export function LawChangeImpact({ changes }: LawChangeImpactProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-indigo-500" />
                    Law Change Impact
                </h3>
                <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2 py-1 rounded-full">
                    {changes.length} New
                </span>
            </div>

            <div className="p-0 overflow-y-auto flex-1">
                <div className="divide-y divide-slate-100">
                    {changes.map((change) => (
                        <div key={change.id} className="p-5 hover:bg-slate-50 transition-colors">
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="font-medium text-slate-800 text-sm leading-snug">{change.title}</h4>
                                <div className={cn(
                                    "flex-shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border",
                                    change.impact_level === 'HIGH' ? "bg-rose-50 text-rose-700 border-rose-200" :
                                        change.impact_level === 'MEDIUM' ? "bg-amber-50 text-amber-700 border-amber-200" :
                                            "bg-slate-50 text-slate-600 border-slate-200"
                                )}>
                                    {change.impact_level} Impact
                                </div>
                            </div>

                            <p className="text-xs text-slate-500 mb-3">{change.description}</p>

                            <div className="flex items-center justify-between">
                                <span className="text-[10px] text-slate-400 font-medium">Effective: {change.effective_date}</span>
                                <button className="text-xs font-medium text-indigo-600 flex items-center hover:underline">
                                    Analyze Impact <ExternalLink className="w-3 h-3 ml-1" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-3 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-center">
                <button className="text-xs text-slate-500 font-medium hover:text-slate-700">View Legal Register History</button>
            </div>
        </div>
    );
}
