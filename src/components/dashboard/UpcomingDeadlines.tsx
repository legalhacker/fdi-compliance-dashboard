import type { ComplianceObligation } from '../../types';
import { Calendar, ArrowRight } from 'lucide-react';


interface UpcomingDeadlinesProps {
    obligations: ComplianceObligation[];
}

export function UpcomingDeadlines({ obligations }: UpcomingDeadlinesProps) {
    // Filter for upcoming/overdue (not compliant) and sort by date
    const upcoming = obligations
        .filter(o => o.status !== 'COMPLIANT' && o.status !== 'NON_COMPLIANT') // Show Due Soon or Overdue or just upcoming
        // Actually, show everything not effectively done? Or strictly by date. 
        // Requirement says "Upcoming Deadlines (30-60-90)"
        // Let's sort by next_deadline asc
        .sort((a, b) => new Date(a.next_deadline).getTime() - new Date(b.next_deadline).getTime())
        .slice(0, 5);

    const getStatusBadge = (status: string, daysLeft: number) => {
        if (status === 'OVERDUE' || daysLeft < 0) {
            return <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20">Overdue</span>;
        }
        if (status === 'DUE_SOON' || daysLeft <= 14) {
            return <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20">Due Soon</span>;
        }
        return <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-700 ring-1 ring-inset ring-slate-600/20">Upcoming</span>;
    };

    const getDaysLeft = (dateStr: string) => {
        const today = new Date('2026-01-18'); // Using today's fixed date for consistency with mock
        const deadline = new Date(dateStr);
        const diffTime = deadline.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800 flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-slate-500" />
                    Upcoming Deadlines
                </h3>
                <button className="text-sm text-emerald-600 font-medium hover:text-emerald-700 flex items-center">
                    View All <ArrowRight className="w-4 h-4 ml-1" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-3 w-1/3">Obligation</th>
                            <th className="px-6 py-3">Deadline</th>
                            <th className="px-6 py-3">Owner</th>
                            <th className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {upcoming.map(item => {
                            const daysLeft = getDaysLeft(item.next_deadline);
                            return (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-slate-800 truncate max-w-xs">{item.description}</p>
                                        <p className="text-xs text-slate-500 mt-0.5">{item.legal_basis}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-medium text-slate-700">{item.next_deadline}</span>
                                        <span className="block text-xs text-slate-400 mt-0.5">
                                            {daysLeft < 0 ? `${Math.abs(daysLeft)} days ago` : `In ${daysLeft} days`}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 mr-2">
                                                {item.owner.charAt(0)}
                                            </div>
                                            <span className="text-slate-600">{item.owner}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {getStatusBadge(item.status, daysLeft)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
