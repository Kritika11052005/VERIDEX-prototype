export const MOCK_DATA = {
  company: {
    name: "ACME Corp",
    ref: "REF-2026-0042",
    industry: "Construction & Infrastructure",
    employees: 847,
    jurisdictions: ["India", "UAE", "Singapore"],
    assessmentDate: "March 2026"
  },

  documents: [
    { id: "DOC-001", name: "Anti-Bribery Policy", tier: 1, uploaded: true, penalty: 0 },
    { id: "DOC-002", name: "Org Chart", tier: 2, uploaded: true, penalty: 0 },
    { id: "DOC-003", name: "Vendor Master List", tier: 2, uploaded: true, penalty: 0 },
    { id: "DOC-004", name: "Gifts & Hospitality Policy", tier: 1, uploaded: true, penalty: 0 },
    { id: "DOC-005", name: "Whistleblowing Policy", tier: 1, uploaded: true, penalty: 0 },
    { id: "DOC-006", name: "Procurement Handbook", tier: 1, uploaded: true, penalty: 0 },
    { id: "DOC-007", name: "External Audit Report 2025", tier: 1, uploaded: true, penalty: 0 },
    { id: "DOC-008", name: "Payment Ledger Master", tier: 1, uploaded: false, penalty: 25 },
    { id: "DOC-009", name: "Intercompany Log", tier: 1, uploaded: false, penalty: 25 },
    { id: "DOC-010", name: "Bank Register", tier: 1, uploaded: false, penalty: 25 },
    { id: "DOC-011", name: "Sanctions Screening Log", tier: 2, uploaded: false, penalty: 10 },
    { id: "DOC-012", name: "Agent Contracts", tier: 2, uploaded: false, penalty: 10 },
    { id: "DOC-013", name: "Cash Records", tier: 2, uploaded: false, penalty: 10 },
    { id: "DOC-014", name: "Whistleblowing Log", tier: 2, uploaded: false, penalty: 10 },
    { id: "DOC-015", name: "Employee Training Records", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-016", name: "KYC Onboarding CSV", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-017", name: "IT Access Logs", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-018", name: "Board Minutes", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-019", name: "Corporate Tax Filings", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-020", name: "ERP System Specs", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-021", name: "Property Lease Agreements", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-022", name: "Logistics Contracts", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-023", name: "HSE Guidelines", tier: 3, uploaded: true, penalty: 0 },
    { id: "DOC-024", name: "Sustainability Report", tier: 3, uploaded: true, penalty: 0 },
  ],

  isoScores: {
    "ISO 37001": { 
      overall: 61, 
      label: "Anti-Bribery Management", 
      clauses: [
        { clause: "§4", name: "Context of Organization", status: "COMPLIANT", score: 80, citation: "DOC-001" },
        { clause: "§5", name: "Leadership & Commitment", status: "COMPLIANT", score: 95, citation: "DOC-001" },
        { clause: "§6", name: "Planning & Risk Assessment", status: "PARTIAL", score: 60, citation: "DOC-002" },
        { clause: "§7", name: "Support & Training", status: "PARTIAL", score: 55, citation: "DOC-015" },
        { clause: "§8.1", name: "Operational Planning", status: "NON-COMPLY", score: 20, citation: "missing" },
        { clause: "§8.4", name: "Due Diligence", status: "PARTIAL", score: 40, citation: "DOC-003" },
        { clause: "§8.7", name: "Gifts & Hospitality", status: "NON-COMPLY", score: 15, citation: "DOC-004" },
        { clause: "§9", name: "Performance Evaluation", status: "PARTIAL", score: 50, citation: "DOC-007" },
        { clause: "§10", name: "Improvement", status: "COMPLIANT", score: 85, citation: "DOC-007" },
      ]
    },
    "ISO 37301": { 
      overall: 48, 
      label: "Compliance Management", 
      clauses: [
        { clause: "§4", name: "Leadership", status: "PARTIAL", score: 50, citation: "DOC-001" },
        { clause: "§5", name: "Planning", status: "NON-COMPLY", score: 30, citation: "missing" },
        { clause: "§6", name: "Support", status: "COMPLIANT", score: 85, citation: "DOC-015" },
        { clause: "§7", name: "Operation", status: "PARTIAL", score: 40, citation: "DOC-006" },
        { clause: "§8", name: "Performance Evaluation", status: "PARTIAL", score: 45, citation: "DOC-007" },
      ]
    },
    "ISO 31000": { 
      overall: 55, 
      label: "Risk Management", 
      clauses: [
        { clause: "§4", name: "Framework", status: "COMPLIANT", score: 75, citation: "DOC-001" },
        { clause: "§5", name: "Process", status: "PARTIAL", score: 50, citation: "DOC-002" },
        { clause: "§6", name: "Risk Identification", status: "PARTIAL", score: 60, citation: "DOC-008" },
        { clause: "§7", name: "Risk Treatment", status: "NON-COMPLY", score: 20, citation: "missing" },
      ]
    },
    "ISO 27001": { 
      overall: 58, label: "Information Security", 
      clauses: [
        { clause: "A.5", name: "Information Security Policies", status: "COMPLIANT", score: 90, citation: "DOC-001" },
        { clause: "A.7", name: "Human Resource Security", status: "PARTIAL", score: 50, citation: "DOC-015" },
        { clause: "A.9", name: "Access Control", status: "PARTIAL", score: 65, citation: "DOC-017" },
        { clause: "A.12", name: "Operations Security", status: "NON-COMPLY", score: 25, citation: "missing" },
      ]
    },
    "ISO 19600": { overall: 48, label: "Compliance (Legacy)", mappedTo: "ISO 37301", clauses: [
        { clause: "MAP-1", name: "Inherited: Leadership", status: "PARTIAL", score: 50, citation: "DOC-001" },
        { clause: "MAP-2", name: "Inherited: Planning", status: "NON-COMPLY", score: 30, citation: "missing" },
    ] },
    "ISO 9001":  { 
      overall: 70, label: "Quality Management", 
      clauses: [
        { clause: "§4", name: "Quality System", status: "COMPLIANT", score: 85, citation: "DOC-001" },
        { clause: "§7", name: "Resource Management", status: "COMPLIANT", score: 75, citation: "DOC-015" },
        { clause: "§8", name: "Product Realization", status: "PARTIAL", score: 55, citation: "DOC-023" },
      ] 
    },
    "ISO 20400": { 
      overall: 42, label: "Sustainable Procurement", 
      clauses: [
        { clause: "§4", name: "Sustainability Principles", status: "PARTIAL", score: 45, citation: "DOC-024" },
        { clause: "§5", name: "Policy Orientation", status: "NON-COMPLY", score: 20, citation: "missing" },
        { clause: "§6", name: "Integration", status: "PARTIAL", score: 55, citation: "DOC-006" },
      ] 
    },
    "ISO 37000": { 
      overall: 50, label: "Governance", 
      clauses: [
        { clause: "§4", name: "Governance Principle 1", status: "COMPLIANT", score: 80, citation: "DOC-018" },
        { clause: "§5", name: "Accountability", status: "PARTIAL", score: 40, citation: "DOC-018" },
        { clause: "§6", name: "Strategic Direction", status: "NON-COMPLY", score: 30, citation: "missing" },
      ] 
    }
  },

  contradictions: [
    {
      id: 1, severity: "CRITICAL", penalty: 25,
      claim: { text: "Dual approval required for all payments above ₹5L", doc: "DOC-004", page: 7, clause: "§8.5" },
      evidence: { text: "8 payments above ₹5L with single signatory approval only", doc: "DOC-008", rows: "234-241" },
      misrepresentation: true
    },
    {
      id: 2, severity: "HIGH", penalty: 15,
      claim: { text: "All corporate gifts logged in central register", doc: "DOC-004", page: 12, clause: "§8.7" },
      evidence: { text: "40 gift claims in expense reports not found in register", doc: "DOC-013", rows: "12-88" },
      misrepresentation: true
    },
    {
      id: 3, severity: "HIGH", penalty: 20,
      claim: { text: "Vendor due diligence completed prior to first payment", doc: "DOC-006", page: 22, clause: "§8.4" },
      evidence: { text: "12 vendors paid 30+ days before DD check initiation", doc: "DOC-008", rows: "Various" },
      misrepresentation: true
    },
    {
      id: 4, severity: "MEDIUM", penalty: 10,
      claim: { text: "100% procurement staff completed anti-bribery training", doc: "DOC-015", page: 3, clause: "§7" },
      evidence: { text: "8 of 34 procurement staff have no training record in ERP", doc: "DOC-020", rows: "EMP-LOG" },
      misrepresentation: false
    }
  ],

  patterns: [
    { 
      id: 1, type: "CYCLE", penalty: 8,
      accounts: ["ACC-0042", "ACC-0091", "ACC-0023"],
      amount: 693500, windowHours: 48,
      crimeType: "Circular Transaction / Trade-Based Laundering" 
    },
    { 
      id: 2, type: "FAN-IN", penalty: 5,
      accounts: ["ACC-0001", "ACC-0002", "ACC-0003", "ACC-0004", "ACC-0005", "ACC-0006"],
      amount: 1240000, windowHours: 72,
      crimeType: "Mule Account Consolidation" 
    },
    { 
      id: 3, type: "CHAIN", penalty: 7,
      accounts: ["ACC-0015", "ACC-0031", "ACC-0044", "ACC-0062"],
      amount: 450000, windowHours: 12,
      crimeType: "Layering Chain" 
    }
  ],

  scores: {
    dataCompleteness: 67,
    isoUnified: 56,
    contradictionPenalty: 70,
    patternPenalty: 20,
    final: 44,
    riskRating: "HIGH RISK",
    maturity: "DEVELOPING"
  },

  graphNodes: [
    { id: "ACC-0042", type: "flagged", volume: 693500, position: [10, 5, 0], connections: ["ACC-0091"] },
    { id: "ACC-0091", type: "flagged", volume: 712000, position: [0, 15, 5], connections: ["ACC-0023"] },
    { id: "ACC-0023", type: "flagged", volume: 685000, position: [-10, 5, -5], connections: ["ACC-0042"] },
    { id: "ACC-0001", type: "offshore", volume: 1240000, position: [0, -20, 10], connections: [] },
    { id: "SUB-01", type: "subsidiary", volume: 200000, position: [-15, -25, 0], connections: ["ACC-0001"] },
    { id: "SUB-02", type: "subsidiary", volume: 210000, position: [-5, -28, 5], connections: ["ACC-0001"] },
    { id: "SUB-03", type: "subsidiary", volume: 195000, position: [5, -28, -5], connections: ["ACC-0001"] },
    { id: "SUB-04", type: "subsidiary", volume: 220000, position: [15, -25, 0], connections: ["ACC-0001"] },
    { id: "ACC-0015", type: "vendor", volume: 450000, position: [25, 10, -10], connections: ["ACC-0031"] },
    { id: "ACC-0031", type: "vendor", volume: 445000, position: [35, 12, -5], connections: ["ACC-0044"] },
    { id: "ACC-0044", type: "vendor", volume: 448000, position: [45, 10, 0], connections: ["ACC-0062"] },
    { id: "ACC-0062", type: "vendor", volume: 440000, position: [55, 8, 5], connections: [] },
    // Add more dummy nodes to reach ~30
    ...Array.from({ length: 18 }).map((_, i) => ({
      id: `ACC-DUMMY-${i}`,
      type: "normal",
      volume: Math.random() * 500000,
      position: [Math.random() * 60 - 30, Math.random() * 60 - 30, Math.random() * 60 - 30],
      connections: []
    }))
  ],

  chatbotResponses: {
    "summary": "VERIDEX analysis of ACME Corp revealed a Unified Multi-ISO score of 44/100, indicating High Risk. Primary drivers are critical document absences (Tier 1) and 4 major control contradictions.",
    "contradictions": "Contradiction #1: The Gifts & Hospitality Policy (DOC-004) mandates dual approval for payments >₹5L, yet the Payment Ledger (DOC-008) shows 8 such payments with only single signatures. This indicates a bypass of internal controls.",
    "iso37001": "ISO 37001 (Anti-Bribery) scored 61%. While leadership commitment is high (95%), operational planning and due diligence are weak (20-40%) due to missing payment records and verification logs.",
    "critical": "The most critical finding is the systemic violation of dual-approval controls for high-value payments, identified as Contradiction #1. This carries a -25 point penalty and raises a Misrepresentation Flag.",
    "pattern": "A circular transaction cycle was detected between accounts ACC-0042, ACC-0091, and ACC-0023, involving ₹6.93L moving through 3 hops within 48 hours. This matches trade-based money laundering signatures.",
    "score": "The score of 44/100 is low due to: -115 points from document absences, -70 points from policy contradictions, and -20 points from suspicious transaction patterns.",
    "recommend": "Top Recommendation: Submit 3 years of Payment Ledger records (DOC-008). This will remove the -25pt absence penalty and enable forensic verification of 5 currently blinded fraud patterns.",
    "missingDocs": "Critical missing Tier 1 documents: Payment Ledger Master (DOC-008), Intercompany Log (DOC-009), and Bank Register (DOC-010).",
    "default": "I found 12 relevant findings in the assessment data for that query. Could you be more specific about which section (ISO, Contradictions, or Patterns) you mean?"
  }
};
