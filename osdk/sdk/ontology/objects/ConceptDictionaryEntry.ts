import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FinancialFact } from './FinancialFact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ConceptDictionaryEntry {
  export type PropertyKeys =
    | 'canonicalConcept'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'factId'
    | 'governanceStatus'
    | 'isAutoMapped'
    | 'lastMappedAt'
    | 'mappingConfidence'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceGaap'
    | 'sourceTag'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly financialFact: $SingleLinkAccessor<FinancialFact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalConcept'
     */
    readonly canonicalConcept: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactId'
     */
    readonly factId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAutoMapped'
     */
    readonly isAutoMapped: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMappedAt'
     */
    readonly lastMappedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MappingConfidence'
     */
    readonly mappingConfidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceGaap'
     */
    readonly sourceGaap: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceTag'
     */
    readonly sourceTag: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConceptDictionaryEntry, ConceptDictionaryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConceptDictionaryEntry.Props = keyof ConceptDictionaryEntry.Props,
  > = $Osdk.Instance<ConceptDictionaryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConceptDictionaryEntry.Props = keyof ConceptDictionaryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConceptDictionaryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConceptDictionaryEntry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConceptDictionaryEntry.ObjectSet;
    props: ConceptDictionaryEntry.Props;
    linksType: ConceptDictionaryEntry.Links;
    strictProps: ConceptDictionaryEntry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'ConceptDictionaryEntry';
    description: 'A canonical concept mapping entry that normalizes source-specific XBRL tags to a unified kotoba concept namespace.';
    displayName: 'Concept Dictionary Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      financialFact: $ObjectMetadata.Link<FinancialFact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalConcept'
       */
      canonicalConcept: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactId'
       */
      factId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAutoMapped'
       */
      isAutoMapped: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMappedAt'
       */
      lastMappedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MappingConfidence'
       */
      mappingConfidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceGaap'
       */
      sourceGaap: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceTag'
       */
      sourceTag: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ConceptDictionaryEntry';
    status: 'ACTIVE';
    titleProperty: 'entryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConceptDictionaryEntry = {
  type: 'object',
  apiName: 'ConceptDictionaryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConceptDictionaryEntry',
  },
} satisfies ConceptDictionaryEntry & { internalDoNotUseMetadata: { rid: string } } as ConceptDictionaryEntry;
