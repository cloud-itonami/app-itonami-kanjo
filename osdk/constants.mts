export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kanjo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kanjo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kanjofinancialdisclosuregraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKanjo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kanjo Financial Disclosure Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for normalizing public-company financial disclosures (balance sheet, income statement, cash-flow) from SEC EDGAR, JP EDINET, UK Companies House, and EU OAM into a unified kotoba Datom knowled" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kanjoFinancialDisclosureGraphToRepositoryAnchor",
    "fromObject": "IssuerEntity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kanjoFinancialDisclosureGraphToCanonicalParent",
    "fromObject": "IssuerEntity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/kanjo-financial-disclosure-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IssuerEntity": "entityId",
  "FilingRecord": "filingId",
  "FinancialFact": "factId",
  "SupplyChokepoint": "chokepointId",
  "IntelReport": "reportId",
  "ConceptDictionaryEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "extract-financial-facts": {
    "objectType": "FinancialFact",
    "primaryKey": "factId"
  },
  "assess-chokepoint-risk": {
    "objectType": "SupplyChokepoint",
    "primaryKey": "chokepointId"
  },
  "generate-intel-report": {
    "objectType": "IntelReport",
    "primaryKey": "reportId"
  },
  "publish-concept-dictionary": {
    "objectType": "ConceptDictionaryEntry",
    "primaryKey": "entryId"
  },
  "publish-intel-report": {
    "objectType": "IntelReport",
    "primaryKey": "reportId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
