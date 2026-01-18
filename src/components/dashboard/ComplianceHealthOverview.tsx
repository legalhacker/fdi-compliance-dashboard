import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { ComplianceStats } from '../../types';
import { cn } from '../../utils/cn';

interface ComplianceHealthOverviewProps {
    stats: ComplianceStats;
}

export function ComplianceHealthOverview({ stats }: ComplianceHealthOverviewProps) {
    const data = [
        { name: 'Score', value: stats.overall_score },
        { name: 'Remaining', value: 100 - stats.overall_score }
    ];

    const getScoreColor = (score: number) => {
        if (score >= 90) return 'text-emerald-600';
        if (score >= 70) return 'text-amber-500';
        return 'text-rose-600';
    };

    const getStrokeColor = (score: number) => {
        if (score >= 90) return '#059669'; // emerald-600
        if (score >= 70) return '#d97706'; // amber-600
        return '#e11d48'; // rose-600
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center justify-between">
            <div>
                <h2 className="text-slate-500 font-medium text-sm uppercase tracking-wide mb-1">Overall Compliance Score</h2>
                <div className="flex items-baseline space-x-3">
                    <span className={cn("text-5xl font-bold tracking-tight", getScoreColor(stats.overall_score))}>
                        {stats.overall_score}%
                    </span>
                    <div className={cn(
                        "flex items-center text-sm font-medium px-2 py-1 rounded-full",
                        stats.score_trend >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                    )}>
                        {stats.score_trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                        {Math.abs(stats.score_trend)}% vs last month
                    </div>
                </div>

                <div className="mt-4 flex items-center space-x-6 text-sm text-slate-600">
                    <div className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-rose-500 mr-2"></div>
                        {stats.open_incidents} Open Incidents
                    </div>
                    <div className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                        {stats.upcoming_deadlines_count} Due Soon
                    </div>
                </div>
            </div>

            <div className="h-32 w-32 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={55}
                            startAngle={90}
                            endAngle={450}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={10}
                        >
                            <Cell fill={getStrokeColor(stats.overall_score)} />
                            <Cell fill="#f1f5f9" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                    {stats.overall_score >= 85 ? (
                        <CheckCircle2 className={cn("w-8 h-8", getScoreColor(stats.overall_score))} />
                    ) : (
                        <AlertTriangle className={cn("w-8 h-8", getScoreColor(stats.overall_score))} />
                    )}
                </div>
            </div>
        </div>
    );
}
