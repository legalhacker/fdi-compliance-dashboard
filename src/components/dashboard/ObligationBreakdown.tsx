import type { ComplianceObligation, ObligationCategory } from '../../types';
import { Briefcase, Users, Scale, Factory, Plane, Lock, FolderKey } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ObligationBreakdownProps {
    obligations: ComplianceObligation[];
}

const CATEGORY_CONFIG: Record<ObligationCategory | 'VARIOUS', { label: string; icon: any; color: string; bg: string }> = {
    CORPORATE: { label: 'Corporate & Inv.', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
    LABOR: { label: 'Labor & Employment', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    TAX: { label: 'Tax & Accounting', icon: Scale, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    EHS: { label: 'EHS & Environment', icon: Factory, color: 'text-amber-600', bg: 'bg-amber-50' },
    CUSTOMS: { label: 'Customs & Trade', icon: Plane, color: 'text-sky-600', bg: 'bg-sky-50' },
    DATA_SEC: { label: 'Data & IT Security', icon: Lock, color: 'text-purple-600', bg: 'bg-purple-50' },
    VARIOUS: { label: 'Various', icon: FolderKey, color: 'text-slate-600', bg: 'bg-slate-50' },
};

export function ObligationBreakdown({ obligations }: ObligationBreakdownProps) {
    // Group obligations by category
    const categories = Object.keys(CATEGORY_CONFIG) as ObligationCategory[];

    const stats = categories.map(cat => {
        const items = obligations.filter(o => o.category === cat);
        const total = items.length;
        const compliant = items.filter(o => o.status === 'COMPLIANT').length;
        const overdue = items.filter(o => o.status === 'OVERDUE' || o.status === 'NON_COMPLIANT').length;
        const dueSoon = items.filter(o => o.status === 'DUE_SOON').length;

        // Only return if category has items (or just show all for dashboard completeness)
        // For demo, we show all defined in mock data, but we filter out empty ones if needed.
        // Let's show all main ones.
        return {
            id: cat,
            ...CATEGORY_CONFIG[cat],
            total,
            compliant,
            overdue,
            dueSoon,
            percent: total > 0 ? Math.round((compliant / total) * 100) : 0
        };
    }).filter(c => c.total > 0);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.map((cat) => (
                <div key={cat.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            <div className={cn("p-2 rounded-lg", cat.bg)}>
                                <cat.icon className={cn("w-5 h-5", cat.color)} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 text-sm">{cat.label}</h3>
                                <p className="text-xs text-slate-500">{cat.total} Obligations</p>
                            </div>
                        </div>
                        {cat.overdue > 0 && (
                            <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded-full">
                                {cat.overdue} Overdue
                            </span>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                            <span>Completion</span>
                            <span className="font-semibold">{cat.percent}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div
                                className={cn("h-full rounded-full",
                                    cat.percent === 100 ? "bg-emerald-500" :
                                        cat.percent > 70 ? "bg-blue-500" : "bg-amber-500"
                                )}
                                style={{ width: `${cat.percent}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
