import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mdv under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryIntake = defineObject({
  apiName: "MarketEntryIntake",
  displayName: "Market-Entry Intake Record",
  pluralDisplayName: "Market-Entry Intake Records",
  description: "An intake submission from a prospective market participant entering the Maldives public-sector procurement pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submitterName: str(),
    submitterRegistrationNumber: str(),
    submissionTimestamp: ts(),
    procurementCategory: str(),
    estimatedContractValue: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernanceCheck = defineObject({
  apiName: "ComplianceGovernanceCheck",
  displayName: "Compliance Governance Check",
  pluralDisplayName: "Compliance Governance Checks",
  description: "A single governance check within the 7-check Market-Entry Compliance Governor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkCode: str(),
    checkResult: str(),
    confidenceScore: dbl(),
    evidenceLinks: str(),
    evaluationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the compliance audit ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    actorId: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhaseRolloutGate = defineObject({
  apiName: "PhaseRolloutGate",
  displayName: "Phase Rollout Gate",
  pluralDisplayName: "Phase Rollout Gates",
  description: "A gate controlling the 0-to-3 phase rollout of the compliance service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentPhase: int(),
    gateStatus: str(),
    approvalRequired: bool(),
    lastTransitionTimestamp: ts(),
    transitionReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFact = defineObject({
  apiName: "RegulatoryFact",
  displayName: "Regulatory Fact",
  pluralDisplayName: "Regulatory Facts",
  description: "A verified regulatory fact or citation grounded in Maldives government domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDomain: str(),
    regulationName: str(),
    issuingAuthority: str(),
    verified: bool(),
    lastVerifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryDecision = defineObject({
  apiName: "MarketEntryDecision",
  displayName: "Market-Entry Decision",
  pluralDisplayName: "Market-Entry Decisions",
  description: "The final decision record produced by the StateGraph pipeline for a market-entry submission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    decidedTimestamp: ts(),
    governorVerdict: str(),
    requiresApproval: bool(),
    decisionRationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasGovernanceChecks = defineLink({
  apiName: "intakeHasGovernanceChecks",
  one: {
    object: objMarketEntryIntake,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernanceCheck,
    metadata: {
      apiName: "governanceChecks",
      displayName: "governanceChecks",
      pluralDisplayName: "governanceChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceCheckInformsDecision = defineLink({
  apiName: "governanceCheckInformsDecision",
  one: {
    object: objComplianceGovernanceCheck,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryDecision,
    metadata: {
      apiName: "informingChecks",
      displayName: "informingChecks",
      pluralDisplayName: "informingChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionLoggedToAudit = defineLink({
  apiName: "decisionLoggedToAudit",
  one: {
    object: objMarketEntryDecision,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggedDecisions",
      displayName: "loggedDecisions",
      pluralDisplayName: "loggedDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryFactSupportsCheck = defineLink({
  apiName: "regulatoryFactSupportsCheck",
  one: {
    object: objRegulatoryFact,
    metadata: {
      apiName: "governanceCheck",
      displayName: "governanceCheck",
      pluralDisplayName: "governanceCheck",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernanceCheck,
    metadata: {
      apiName: "supportingFacts",
      displayName: "supportingFacts",
      pluralDisplayName: "supportingFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGateControlsDecision = defineLink({
  apiName: "phaseGateControlsDecision",
  one: {
    object: objPhaseRolloutGate,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryDecision,
    metadata: {
      apiName: "controlledDecisions",
      displayName: "controlledDecisions",
      pluralDisplayName: "controlledDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryIntake = defineCreateObjectAction({
  objectType: objMarketEntryIntake,
  apiName: "submit-market-entry-intake",
  displayName: "Submit Market-Entry Intake",
  description: "Creates a new market-entry intake record and triggers the StateGraph pipeline (intake -> advise -> govern -> decide).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submitterName: reqStr(),
    submitterRegistrationNumber: reqStr(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceGovernanceCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Runs a single governance check (one of the 7 checks) against an intake and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkCode: reqStr(),
    checkResult: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the append-only audit ledger for any state-changing action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePhaseRolloutGate = defineCreateObjectAction({
  objectType: objPhaseRolloutGate,
  apiName: "advance-phase-rollout-gate",
  displayName: "Advance Phase Rollout Gate",
  description: "Transitions the rollout gate to the next phase (0->1->2->3) with optional human approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentPhase: reqInt(),
    gateStatus: reqStr(),
    approvalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRegulatoryFact = defineCreateObjectAction({
  objectType: objRegulatoryFact,
  apiName: "verify-regulatory-fact",
  displayName: "Verify Regulatory Fact",
  description: "Re-verifies a regulatory fact against its cited government source domain and updates the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDomain: reqStr(),
    regulationName: reqStr(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderMarketEntryDecision = defineCreateObjectAction({
  objectType: objMarketEntryDecision,
  apiName: "render-market-entry-decision",
  displayName: "Render Market-Entry Decision",
  description: "Produces the final commit, hold, or request-approval decision from the aggregated governance check results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    decidedTimestamp: reqTs(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
