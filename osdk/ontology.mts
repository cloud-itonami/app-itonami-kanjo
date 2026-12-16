import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIssuerEntity = defineObject({
  apiName: "IssuerEntity",
  displayName: "Issuer Entity",
  pluralDisplayName: "Issuer Entitys",
  description: "A publicly listed company whose financial statements are ingested from primary disclosure filings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    tickerSymbol: str(),
    exchangeCode: str(),
    jurisdiction: str(),
    isicCode: str(),
    filingCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "A primary disclosure filing (10-K, 20-Q, 20-F, 有価証券報告書, etc.) registered from an authoritative source.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    formType: str(),
    sourceRegistry: str(),
    filingDate: ts(),
    fiscalPeriodEnd: ts(),
    currencyCode: str(),
    isVerified: bool(),
    entityId: str(),
    reportId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinancialFact = defineObject({
  apiName: "FinancialFact",
  displayName: "Financial Fact",
  pluralDisplayName: "Financial Facts",
  description: "A single normalized line item from a financial statement, mapped to a canonical kotoba concept across JP-GAAP, US-GAAP, and IFRS.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    canonicalConcept: str(),
    sourceConcept: str(),
    statementType: str(),
    valueAmount: dbl(),
    unitOfMeasure: str(),
    periodStart: ts(),
    filingId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChokepoint = defineObject({
  apiName: "SupplyChokepoint",
  displayName: "Supply Chokepoint",
  pluralDisplayName: "Supply Chokepoints",
  description: "A critical supply-chain dependency node that can disrupt issuer operations, shared with the kabuto supply-chain graph.",
  primaryKeyPropertyApiName: "chokepointId",
  titlePropertyApiName: "chokepointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chokepointId: str(),
    chokepointName: str(),
    dependencyType: str(),
    riskScore: dbl(),
    geographicRegion: str(),
    substitutability: dbl(),
    lastAssessedAt: ts(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelReport = defineObject({
  apiName: "IntelReport",
  displayName: "Intel Report",
  pluralDisplayName: "Intel Reports",
  description: "A generated intelligence report synthesizing financial facts, filing records, and chokepoint risks into a publishable disclosure artifact.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    reportBody: str(),
    generatedAt: ts(),
    factCount: int(),
    chokepointCount: int(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConceptDictionaryEntry = defineObject({
  apiName: "ConceptDictionaryEntry",
  displayName: "Concept Dictionary Entry",
  pluralDisplayName: "Concept Dictionary Entrys",
  description: "A canonical concept mapping entry that normalizes source-specific XBRL tags to a unified kotoba concept namespace.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    canonicalConcept: str(),
    sourceGaap: str(),
    sourceTag: str(),
    mappingConfidence: dbl(),
    isAutoMapped: bool(),
    lastMappedAt: ts(),
    factId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssuerFiling = defineLink({
  apiName: "issuerFiling",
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

export const linkFilingFinancialFact = defineLink({
  apiName: "filingFinancialFact",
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
  manyForeignKeyProperty: "filingId",
});

export const linkFinancialFactConceptMapping = defineLink({
  apiName: "financialFactConceptMapping",
  one: {
    object: objFinancialFact,
    metadata: {
      apiName: "conceptMappings",
      displayName: "conceptMappings",
      pluralDisplayName: "conceptMappings",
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
  manyForeignKeyProperty: "factId",
});

export const linkIssuerChokepointExposure = defineLink({
  apiName: "issuerChokepointExposure",
  one: {
    object: objIssuerEntity,
    metadata: {
      apiName: "chokepointExposures",
      displayName: "chokepointExposures",
      pluralDisplayName: "chokepointExposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChokepoint,
    metadata: {
      apiName: "issuerEntity",
      displayName: "issuerEntity",
      pluralDisplayName: "issuerEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntelReportSourceFiling = defineLink({
  apiName: "intelReportSourceFiling",
  one: {
    object: objIntelReport,
    metadata: {
      apiName: "sourceFilings",
      displayName: "sourceFilings",
      pluralDisplayName: "sourceFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "intelReport",
      displayName: "intelReport",
      pluralDisplayName: "intelReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kanjoFinancialDisclosureGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kanjoFinancialDisclosureGraphGovernedRecords",
      displayName: "kanjoFinancialDisclosureGraphGovernedRecords",
      pluralDisplayName: "kanjoFinancialDisclosureGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuerEntity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kanjoFinancialDisclosureGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kanjoFinancialDisclosureGraphDomainItems",
      displayName: "kanjoFinancialDisclosureGraphDomainItems",
      pluralDisplayName: "kanjoFinancialDisclosureGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuerEntity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "register-filing",
  displayName: "Register Filing",
  description: "Registers a new primary disclosure filing from SEC EDGAR, JP EDINET, UK Companies House, or EU OAM, computing the validation digest and setting egress posture.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    formType: reqStr(),
    sourceRegistry: reqStr(),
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
  description: "Parses XBRL data from a registered filing and extracts each line item as a normalized FinancialFact, applying concept dictionary mappings for cross-GAAP reconciliation.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    canonicalConcept: reqStr(),
    sourceConcept: reqStr(),
    statementType: reqStr(),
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
  description: "Recomputes the risk score for a supply chokepoint based on issuer exposure concentration, substitutability analysis, and geographic risk factors.",
  status: "active",
  parameterConfiguration: {
    chokepointId: reqStr(),
    chokepointName: reqStr(),
    dependencyType: reqStr(),
    riskScore: reqDbl(),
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
  displayName: "Generate Intel Report",
  description: "Synthesizes financial facts, filing records, and chokepoint risk assessments into a structured intelligence report for a given issuer entity.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    reportBody: reqStr(),
    generatedAt: reqTs(),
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
  description: "Publishes a batch of concept dictionary entries to the kotoba mesh, making canonical XBRL-to-kotoba mappings available to downstream consumers.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    canonicalConcept: reqStr(),
    sourceGaap: reqStr(),
    sourceTag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishIntelReport = defineCreateObjectAction({
  objectType: objIntelReport,
  apiName: "publish-intel-report",
  displayName: "Publish Intel Report",
  description: "Publishes a generated intel report via the autonomous self-publish pipeline (ADR-2606032000), computing the publication digest and marking the report as published.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    reportBody: reqStr(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
