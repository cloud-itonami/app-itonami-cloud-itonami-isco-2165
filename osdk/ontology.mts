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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2165 under ADR-2608130100 and ADR-0093.",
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

export const objSurveyRecord = defineObject({
  apiName: "SurveyRecord",
  displayName: "Survey Record",
  pluralDisplayName: "Survey Records",
  description: "A field survey record capturing geodetic measurements, control points, and observational data collected during a site visit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyCode: str(),
    siteName: str(),
    collectedAt: ts(),
    controlPointCount: int(),
    fieldSafetyScore: dbl(),
    isFieldComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGisProduct = defineObject({
  apiName: "GisProduct",
  displayName: "GIS Product",
  pluralDisplayName: "GIS Products",
  description: "A derived map or geographic information system product generated from one or more survey records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    projectionSystem: str(),
    generatedAt: ts(),
    geodeticAccuracyMeters: dbl(),
    isApprovedForRelease: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundaryDiscrepancyReport = defineObject({
  apiName: "BoundaryDiscrepancyReport",
  displayName: "Boundary Discrepancy Report",
  pluralDisplayName: "Boundary Discrepancy Reports",
  description: "A report documenting detected inconsistencies between recorded boundary positions and physical or legal boundary markers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    discrepancyType: str(),
    severityLevel: int(),
    detectedAt: ts(),
    offsetDistanceMeters: dbl(),
    requiresSurveyorSignOff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCartographyGovernor = defineObject({
  apiName: "CartographyGovernor",
  displayName: "Cartography Governor",
  pluralDisplayName: "Cartography Governors",
  description: "An independent governance entity that reviews, gates, and approves proposed actions before they affect survey records or GIS products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorProfile: str(),
    reviewQueueDepth: int(),
    lastReviewAt: ts(),
    autoApproveThreshold: dbl(),
    isGovernorActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldActor = defineObject({
  apiName: "FieldActor",
  displayName: "Field Actor",
  pluralDisplayName: "Field Actors",
  description: "The robotic agent that performs physical domain work including data collection, product drafting, and discrepancy flagging under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorIdentity: str(),
    currentPhase: str(),
    lastHeartbeatAt: ts(),
    activeTaskCount: int(),
    isAuthorizedForField: bool(),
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
  description: "An immutable, append-only record of a governed action, decision, or state transition within the cartography support system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    governorDecision: str(),
    recordedAt: ts(),
    ledgerSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurveyRecordProducesGisProduct = defineLink({
  apiName: "surveyRecordProducesGisProduct",
  one: {
    object: objSurveyRecord,
    metadata: {
      apiName: "gisProducts",
      displayName: "gisProducts",
      pluralDisplayName: "gisProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGisProduct,
    metadata: {
      apiName: "sourceSurveyRecords",
      displayName: "sourceSurveyRecords",
      pluralDisplayName: "sourceSurveyRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurveyRecordFlagsBoundaryDiscrepancy = defineLink({
  apiName: "surveyRecordFlagsBoundaryDiscrepancy",
  one: {
    object: objSurveyRecord,
    metadata: {
      apiName: "discrepancyReports",
      displayName: "discrepancyReports",
      pluralDisplayName: "discrepancyReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundaryDiscrepancyReport,
    metadata: {
      apiName: "sourceSurveyRecord",
      displayName: "sourceSurveyRecord",
      pluralDisplayName: "sourceSurveyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldActorOperatesUnderGovernor = defineLink({
  apiName: "fieldActorOperatesUnderGovernor",
  one: {
    object: objFieldActor,
    metadata: {
      apiName: "governorAssignments",
      displayName: "governorAssignments",
      pluralDisplayName: "governorAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCartographyGovernor,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewsAuditLedgerEntry = defineLink({
  apiName: "governorReviewsAuditLedgerEntry",
  one: {
    object: objCartographyGovernor,
    metadata: {
      apiName: "reviewedEntries",
      displayName: "reviewedEntries",
      pluralDisplayName: "reviewedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldActorGeneratesAuditLedgerEntry = defineLink({
  apiName: "fieldActorGeneratesAuditLedgerEntry",
  one: {
    object: objFieldActor,
    metadata: {
      apiName: "generatedEntries",
      displayName: "generatedEntries",
      pluralDisplayName: "generatedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "generatingActor",
      displayName: "generatingActor",
      pluralDisplayName: "generatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateSurveyRecord = defineCreateObjectAction({
  objectType: objSurveyRecord,
  apiName: "create-survey-record",
  displayName: "Create Survey Record",
  description: "Initiates a new field survey record with site metadata and begins geodetic data collection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyCode: reqStr(),
    siteName: reqStr(),
    collectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateGisProduct = defineCreateObjectAction({
  objectType: objGisProduct,
  apiName: "generate-gis-product",
  displayName: "Generate GIS Product",
  description: "Derives a map or GIS deliverable from one or more completed survey records and computes positional accuracy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    projectionSystem: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagBoundaryDiscrepancy = defineCreateObjectAction({
  objectType: objBoundaryDiscrepancyReport,
  apiName: "flag-boundary-discrepancy",
  displayName: "Flag Boundary Discrepancy",
  description: "Documents an inconsistency between recorded boundary positions and physical markers, assigning severity and sign-off requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    discrepancyType: reqStr(),
    severityLevel: reqInt(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGisProduct = defineCreateObjectAction({
  objectType: objGisProduct,
  apiName: "approve-gis-product",
  displayName: "Approve GIS Product",
  description: "Governor-gated approval that marks a GIS product as ready for release after accuracy and completeness review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    projectionSystem: reqStr(),
    generatedAt: reqTs(),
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
  description: "Records an immutable, sequenced entry capturing a governed action, decision, or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
