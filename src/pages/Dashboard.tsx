import { MOCK_OBLIGATIONS, MOCK_STATS, MOCK_LAW_CHANGES, MOCK_INCIDENTS } from '../data/mockData';
import { ComplianceHealthOverview } from '../components/dashboard/ComplianceHealthOverview';
import { ObligationBreakdown } from '../components/dashboard/ObligationBreakdown';
import { UpcomingDeadlines } from '../components/dashboard/UpcomingDeadlines';
import { LawChangeImpact } from '../components/dashboard/LawChangeImpact';
import { IncidentLog } from '../components/dashboard/IncidentLog';
import { useRole } from '../context/RoleContext';

export function Dashboard() {
    const { currentRole } = useRole();
    const isAuditor = currentRole === 'AUDITOR';

    // In a real app, we might filter data based on role here for security.
    // For this, we just pass data.

    return (
        <>
            {/* Top Row: Heath Overview & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <ComplianceHealthOverview stats={MOCK_STATS} />
                </div>
                <div className="lg:col-span-1 h-full">
                    {/* Placeholder for "Action Items" or just Law Change if space permits. 
               Let's put Law Change here to make it prominent. */}
                    <LawChangeImpact changes={MOCK_LAW_CHANGES} />
                </div>
            </div>

            {/* Middle Row: Breakdown */}
            <div>
                <h2 className="text-lg font-bold text-slate-800 mb-4">Obligation Status by Category</h2>
                <ObligationBreakdown obligations={MOCK_OBLIGATIONS} />
            </div>

            {/* Bottom Row: Deadlines & Incidents */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <UpcomingDeadlines obligations={MOCK_OBLIGATIONS} />
                    <IncidentLog incidents={MOCK_INCIDENTS} />
                </div>
                <div className="lg:col-span-1">
                    {/* Audit Readiness / Evidence Status Summary */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 h-full">
                        <h3 className="font-semibold text-slate-800 mb-4">Evidence Readiness</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-600">Documents Uploaded</span>
                                <span className="font-medium text-emerald-600">45/52</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                            </div>

                            <div className="pt-4 border-t border-slate-100 mt-4">
                                <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-colors">
                                    {isAuditor ? "Export Audit Pack" : "Review Missing Evidence"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
