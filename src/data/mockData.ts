import type { ComplianceObligation, ComplianceStats, LawChange } from '../types';

export const MOCK_OBLIGATIONS: ComplianceObligation[] = [
    {
        id: 'CORP-001',
        category: 'CORPORATE',
        description: 'Submit Annual Investment Report (IRC)',
        legal_basis: 'Investment Law 2020, Art. 71',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-03-31',
        owner: 'Legal / Finance',
        status: 'COMPLIANT',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'COMPLETE'
    },
    {
        id: 'LABOR-002',
        category: 'LABOR',
        description: 'Submit Periodic Labor Usage Report (First half)',
        legal_basis: 'Labor Code 2019, Art. 12',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-05-25',
        owner: 'HR',
        status: 'COMPLIANT',
        risk_weight: 'MEDIUM',
        evidence_required: true,
        evidence_status: 'COMPLETE'
    },
    {
        id: 'TAX-001',
        category: 'TAX',
        description: 'Corporate Income Tax (CIT) Finalization',
        legal_basis: 'Law on Tax Administration 2019',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-03-31',
        owner: 'Finance',
        status: 'DUE_SOON',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'PENDING_REVIEW'
    },
    {
        id: 'EHS-005',
        category: 'EHS',
        description: 'Annual Working Environment Monitoring (WEM)',
        legal_basis: 'Law on OSH 2015, Art. 18',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-11-30',
        owner: 'EHS',
        status: 'COMPLIANT',
        risk_weight: 'MEDIUM',
        evidence_required: true,
        evidence_status: 'COMPLETE'
    },
    {
        id: 'EHS-009',
        category: 'EHS',
        description: 'Fire Safety Inspection & Equipment Check',
        legal_basis: 'Decree 136/2020/ND-CP',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-02-15',
        owner: 'EHS',
        status: 'DUE_SOON',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'MISSING'
    },
    {
        id: 'CUST-012',
        category: 'CUSTOMS',
        description: 'Liquidation Report for EPE (Form 15/BCQT)',
        legal_basis: 'Circular 38/2015/TT-BTC',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-03-30',
        owner: 'Logistics',
        status: 'COMPLIANT',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'COMPLETE'
    },
    {
        id: 'DATA-022',
        category: 'DATA_SEC',
        description: 'DPIA for new Employee Data Processing',
        legal_basis: 'Decree 13/2023/ND-CP (PDPD)',
        deadline_type: 'EVENT_BASED',
        next_deadline: '2026-01-20',
        owner: 'HR / IT',
        status: 'OVERDUE',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'MISSING'
    },
    {
        id: 'ENV-033',
        category: 'EHS',
        description: 'Wastewater Discharge Permit Renewal',
        legal_basis: 'Law on Env Protection 2020',
        deadline_type: 'ONE_OFF',
        next_deadline: '2026-06-15',
        owner: 'EHS',
        status: 'COMPLIANT',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'PENDING_REVIEW'
    },
    {
        id: 'LABOR-045',
        category: 'LABOR',
        description: 'Trade Union Fee Remittance (monthly)',
        legal_basis: 'Law on Trade Union',
        deadline_type: 'PERIODIC',
        next_deadline: '2026-01-31',
        owner: 'HR / Finance',
        status: 'COMPLIANT',
        risk_weight: 'LOW',
        evidence_required: true,
        evidence_status: 'COMPLETE'
    },
    {
        id: 'CORP-011',
        category: 'CORPORATE',
        description: 'Update ERC for new Legal Rep',
        legal_basis: 'Enterprise Law 2020',
        deadline_type: 'EVENT_BASED',
        next_deadline: '2026-02-10',
        owner: 'Legal',
        status: 'DUE_SOON',
        risk_weight: 'HIGH',
        evidence_required: true,
        evidence_status: 'MISSING'
    }
];

export const MOCK_STATS: ComplianceStats = {
    overall_score: 82,
    score_trend: -3,
    open_incidents: 2,
    upcoming_deadlines_count: 4
};

export const MOCK_LAW_CHANGES: LawChange[] = [
    {
        id: 'LAW-2025-01',
        title: 'New Land Law 2024 Effective Date',
        description: 'Identify land use right valuation changes impacting standard rent contracts.',
        effective_date: '2025-01-01',
        impact_level: 'HIGH',
        affected_obligations: ['CORP-001', 'TAX-001']
    },
    {
        id: 'LAW-2025-05',
        title: 'Decree on PDPD Penalty Adjustments',
        description: 'Increased fines for cross-border data transfer violations.',
        effective_date: '2025-03-01',
        impact_level: 'MEDIUM',
        affected_obligations: ['DATA-022']
    }
];

export interface Incident {
    id: string;
    date: string;
    authority: string;
    findings: string;
    status: 'OPEN' | 'CLOSED';
}

export const MOCK_INCIDENTS: Incident[] = [
    {
        id: 'INC-2025-001',
        date: '2025-12-15',
        authority: 'Fire Police (PC07)',
        findings: 'Minor obstruction in Warehouse B exit path. Correct immediately.',
        status: 'CLOSED'
    },
    {
        id: 'INC-2025-002',
        date: '2026-01-10',
        authority: 'Dept of Labor (DOLISA)',
        findings: 'Overtime hours for assembly line exceed monthly cap. Review shifts.',
        status: 'OPEN'
    }
];
