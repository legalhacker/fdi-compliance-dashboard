export type ComplianceStatus = 'COMPLIANT' | 'DUE_SOON' | 'OVERDUE' | 'NON_COMPLIANT';
export type ObligationCategory = 'CORPORATE' | 'LABOR' | 'TAX' | 'EHS' | 'CUSTOMS' | 'DATA_SEC';
export type UserRole = 'HQ_VIEWER' | 'LEGAL_MANAGER' | 'PLANT_DIRECTOR' | 'HR_EHS' | 'AUDITOR';
export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type EvidenceStatus = 'COMPLETE' | 'MISSING' | 'PENDING_REVIEW';

export interface ComplianceObligation {
    id: string;
    category: ObligationCategory;
    description: string;
    legal_basis: string;
    deadline_type: 'ONE_OFF' | 'PERIODIC' | 'EVENT_BASED';
    next_deadline: string; // ISO Date YYYY-MM-DD
    owner: string;
    status: ComplianceStatus;
    risk_weight: RiskLevel;
    evidence_required: boolean;
    evidence_status: EvidenceStatus;
}

export interface LawChange {
    id: string;
    title: string;
    description: string;
    effective_date: string;
    impact_level: RiskLevel;
    affected_obligations: string[]; // ids of obligations
}

export interface ComplianceStats {
    overall_score: number;
    score_trend: number; // + or - change
    open_incidents: number;
    upcoming_deadlines_count: number;
}
