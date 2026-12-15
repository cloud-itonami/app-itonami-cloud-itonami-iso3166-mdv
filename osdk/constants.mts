export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mdv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mdvmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mdv" as const;
export const ONTOLOGY_DISPLAY_NAME = "Maldives Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Maldives public-sector market-entry and procurement compliance service, covering intake, advisory, governance, audit, and phase-rollout artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mdv-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryIntake": "entityId",
  "ComplianceGovernanceCheck": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhaseRolloutGate": "entityId",
  "RegulatoryFact": "entityId",
  "MarketEntryDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-intake": {
    "objectType": "MarketEntryIntake",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-check": {
    "objectType": "ComplianceGovernanceCheck",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "advance-phase-rollout-gate": {
    "objectType": "PhaseRolloutGate",
    "primaryKey": "entityId"
  },
  "verify-regulatory-fact": {
    "objectType": "RegulatoryFact",
    "primaryKey": "entityId"
  },
  "render-market-entry-decision": {
    "objectType": "MarketEntryDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
