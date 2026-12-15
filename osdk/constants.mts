export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kanjo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kanjo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanjofinancialdisclosuregraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKanjo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kanjo — Public-Company Financial-Disclosure Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ingesting, normalizing, and linking public-company financial disclosures (balance sheet, income statement, cash-flow) across JP-GAAP, US-GAAP, and IFRS filings into a content-addressed Ko" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kanjo-financial-disclosure-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FilingRecord": "entityId",
  "FinancialFact": "entityId",
  "IssuerEntity": "entityId",
  "ConceptDictionaryEntry": "entityId",
  "IntelReport": "entityId",
  "SupplyChokepoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "entityId"
  },
  "extract-financial-facts": {
    "objectType": "FinancialFact",
    "primaryKey": "entityId"
  },
  "publish-concept-dictionary": {
    "objectType": "ConceptDictionaryEntry",
    "primaryKey": "entityId"
  },
  "generate-intel-report": {
    "objectType": "IntelReport",
    "primaryKey": "entityId"
  },
  "assess-chokepoint-risk": {
    "objectType": "SupplyChokepoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
