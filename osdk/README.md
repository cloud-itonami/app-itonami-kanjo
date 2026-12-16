<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kanjo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kanjo-v1`
- **Display Name**: Kanjo Financial Disclosure Knowledge Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kanjoFinancialDisclosureGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kanjoFinancialDisclosureGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IssuerEntity` (PK: `entityId`) — A publicly listed company whose financial statements are ingested from primary disclosure filings.
- `FilingRecord` (PK: `filingId`) — A primary disclosure filing (10-K, 20-Q, 20-F, 有価証券報告書, etc.) registered from an authoritative source.
- `FinancialFact` (PK: `factId`) — A single normalized line item from a financial statement, mapped to a canonical kotoba concept across JP-GAAP, US-GAAP, and IFRS.
- `SupplyChokepoint` (PK: `chokepointId`) — A critical supply-chain dependency node that can disrupt issuer operations, shared with the kabuto supply-chain graph.
- `IntelReport` (PK: `reportId`) — A generated intelligence report synthesizing financial facts, filing records, and chokepoint risks into a publishable disclosure artifact.
- `ConceptDictionaryEntry` (PK: `entryId`) — A canonical concept mapping entry that normalizes source-specific XBRL tags to a unified kotoba concept namespace.
