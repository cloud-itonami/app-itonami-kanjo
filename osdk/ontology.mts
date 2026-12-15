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
  description: "Common governed interface for cloud-itonami/app-itonami-kanjo under ADR-2608130100 and ADR-0093.",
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

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record (提出書)",
  pluralDisplayName: "Filing Record (提出書)s",
  description: "A primary regulatory filing (10-K, 20-Q, 20-F, 有価証券報告書, etc.) submitted by a listed company to a securities regulator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulatorCode: str(),
    formType: str(),
    filingDate: ts(),
    accessionNumber: str(),
    jurisdiction: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinancialFact = defineObject({
  apiName: "FinancialFact",
  displayName: "Financial Fact (財務事実)",
  pluralDisplayName: "Financial Fact (財務事実)s",
  description: "A single normalized line-item from a financial statement, mapped to a canonical Kotoba concept so that JP-GAAP, US-GAAP, and IFRS values are comparable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canonicalConcept: str(),
    reportedValue: dbl(),
    reportedCurrency: str(),
    normalizedValue: dbl(),
    fiscalPeriod: str(),
    statementType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssuerEntity = defineObject({
  apiName: "IssuerEntity",
  displayName: "Issuer Entity (発行者)",
  pluralDisplayName: "Issuer Entity (発行者)s",
  description: "A publicly listed company that files regulatory disclosures, identified by its exchange listing and CIK/SEI code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    tickerSymbol: str(),
    cikCode: str(),
    seiCode: str(),
    listingExchange: str(),
    incorporationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConceptDictionaryEntry = defineObject({
  apiName: "ConceptDictionaryEntry",
  displayName: "Concept Dictionary Entry (概念辞書)",
  pluralDisplayName: "Concept Dictionary Entry (概念辞書)s",
  description: "A canonical Kotoba concept definition that maps raw XBRL tags from multiple GAAP frameworks to a single normalized concept.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptKey: str(),
    displayName: str(),
    description: str(),
    sourceGaapTags: str(),
    version: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelReport = defineObject({
  apiName: "IntelReport",
  displayName: "Intelligence Report (インテリジェンス報告)",
  pluralDisplayName: "Intelligence Report (インテリジェンス報告)s",
  description: "An analytical report generated by Kanjo from ingested financial facts, summarizing trends, anomalies, or cross-entity comparisons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    reportType: str(),
    generatedAt: ts(),
    confidenceScore: dbl(),
    isPublished: bool(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChokepoint = defineObject({
  apiName: "SupplyChokepoint",
  displayName: "Supply Chokepoint (供給関所)",
  pluralDisplayName: "Supply Chokepoint (供給関所)s",
  description: "A critical dependency node in the Kabuto supply-chain graph that intersects with Kanjo financial disclosures, linking financial exposure to supply-chain risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokepointName: str(),
    riskSeverity: int(),
    affectedIssuerCount: int(),
    lastAssessedAt: ts(),
    isCritical: bool(),
    geographicRegion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssuerFilesFiling = defineLink({
  apiName: "issuerFilesFiling",
  one: {
    object: objIssuerEntity,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "issuerEntity",
      displayName: "issuerEntity",
      pluralDisplayName: "issuerEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingContainsFact = defineLink({
  apiName: "filingContainsFact",
  one: {
    object: objFilingRecord,
    metadata: {
      apiName: "financialFacts",
      displayName: "financialFacts",
      pluralDisplayName: "financialFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialFact,
    metadata: {
      apiName: "filingRecord",
      displayName: "filingRecord",
      pluralDisplayName: "filingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFactMapsToConcept = defineLink({
  apiName: "factMapsToConcept",
  one: {
    object: objFinancialFact,
    metadata: {
      apiName: "conceptEntries",
      displayName: "conceptEntries",
      pluralDisplayName: "conceptEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConceptDictionaryEntry,
    metadata: {
      apiName: "financialFact",
      displayName: "financialFact",
      pluralDisplayName: "financialFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportAnalyzesFacts = defineLink({
  apiName: "reportAnalyzesFacts",
  one: {
    object: objIntelReport,
    metadata: {
      apiName: "analyzedFacts",
      displayName: "analyzedFacts",
      pluralDisplayName: "analyzedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialFact,
    metadata: {
      apiName: "intelReport",
      displayName: "intelReport",
      pluralDisplayName: "intelReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChokepointExposesIssuer = defineLink({
  apiName: "chokepointExposesIssuer",
  one: {
    object: objSupplyChokepoint,
    metadata: {
      apiName: "exposedIssuers",
      displayName: "exposedIssuers",
      pluralDisplayName: "exposedIssuers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuerEntity,
    metadata: {
      apiName: "supplyChokepoint",
      displayName: "supplyChokepoint",
      pluralDisplayName: "supplyChokepoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "register-filing",
  displayName: "Register Filing",
  description: "Ingest a new regulatory filing from SEC EDGAR, JP EDINET, UK Companies House, or EU OAM and register it as a content-addressed Kotoba Datom.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulatorCode: reqStr(),
    formType: reqStr(),
    filingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractFinancialFacts = defineCreateObjectAction({
  objectType: objFinancialFact,
  apiName: "extract-financial-facts",
  displayName: "Extract Financial Facts",
  description: "Parse XBRL line items from a registered filing and create normalized FinancialFact Datoms mapped to canonical Kotoba concepts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    canonicalConcept: reqStr(),
    reportedValue: reqDbl(),
    reportedCurrency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishConceptDictionary = defineCreateObjectAction({
  objectType: objConceptDictionaryEntry,
  apiName: "publish-concept-dictionary",
  displayName: "Publish Concept Dictionary",
  description: "Publish or update a version of the canonical concept dictionary, ensuring JP-GAAP, US-GAAP, and IFRS tag mappings remain current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptKey: reqStr(),
    displayName: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateIntelReport = defineCreateObjectAction({
  objectType: objIntelReport,
  apiName: "generate-intel-report",
  displayName: "Generate Intelligence Report",
  description: "Run analytical methods (trend analysis, anomaly detection, peer comparison) over ingested financial facts and produce a new IntelReport.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    reportType: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessChokepointRisk = defineCreateObjectAction({
  objectType: objSupplyChokepoint,
  apiName: "assess-chokepoint-risk",
  displayName: "Assess Chokepoint Risk",
  description: "Re-evaluate the risk severity and issuer exposure for a supply chokepoint by cross-referencing Kabuto dependency-graph data with Kanjo financial disclosures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokepointName: reqStr(),
    riskSeverity: reqInt(),
    affectedIssuerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
