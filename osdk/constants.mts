export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2165" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-216-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cartographysurveyorsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2165" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cartography & Surveyor Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2165 domain ontology for a field-data collection and record-keeping assistant that prepares survey records, GIS products, and boundary-discrepancy reports under a governor-gated actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cartography-surveyor-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveyRecord": "entityId",
  "GisProduct": "entityId",
  "BoundaryDiscrepancyReport": "entityId",
  "CartographyGovernor": "entityId",
  "FieldActor": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-survey-record": {
    "objectType": "SurveyRecord",
    "primaryKey": "entityId"
  },
  "generate-gis-product": {
    "objectType": "GisProduct",
    "primaryKey": "entityId"
  },
  "flag-boundary-discrepancy": {
    "objectType": "BoundaryDiscrepancyReport",
    "primaryKey": "entityId"
  },
  "approve-gis-product": {
    "objectType": "GisProduct",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
