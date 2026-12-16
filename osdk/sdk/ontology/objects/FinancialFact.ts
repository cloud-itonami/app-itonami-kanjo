import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FilingRecord } from './FilingRecord.js';
import type { ConceptDictionaryEntry } from './ConceptDictionaryEntry.js';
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

export namespace FinancialFact {
  export type PropertyKeys =
    | 'canonicalConcept'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'factId'
    | 'filingId'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'periodStart'
    | 'repositoryAnchorId'
    | 'sourceConcept'
    | 'statementType'
    | 'unitOfMeasure'
    | 'updatedAt'
    | 'validationDigest'
    | 'valueAmount';

  export interface Links {
    readonly conceptMappings: ConceptDictionaryEntry.ObjectSet;
    readonly filingRecord: $SingleLinkAccessor<FilingRecord>;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactId'
     */
    readonly factId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FilingId'
     */
    readonly filingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeriodStart'
     */
    readonly periodStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceConcept'
     */
    readonly sourceConcept: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatementType'
     */
    readonly statementType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitOfMeasure'
     */
    readonly unitOfMeasure: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ValueAmount'
     */
    readonly valueAmount: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FinancialFact, FinancialFact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinancialFact.Props = keyof FinancialFact.Props,
  > = $Osdk.Instance<FinancialFact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinancialFact.Props = keyof FinancialFact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FinancialFact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FinancialFact';
  primaryKeyApiName: 'factId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinancialFact.ObjectSet;
    props: FinancialFact.Props;
    linksType: FinancialFact.Links;
    strictProps: FinancialFact.StrictProps;
    requiredProps: 'factId';
    apiName: 'FinancialFact';
    description: 'A single normalized line item from a financial statement, mapped to a canonical kotoba concept across JP-GAAP, US-GAAP, and IFRS.';
    displayName: 'Financial Fact';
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
      conceptMappings: $ObjectMetadata.Link<ConceptDictionaryEntry, true>;
      filingRecord: $ObjectMetadata.Link<FilingRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'factId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactId'
       */
      factId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingId'
       */
      filingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeriodStart'
       */
      periodStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceConcept'
       */
      sourceConcept: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementType'
       */
      statementType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitOfMeasure'
       */
      unitOfMeasure: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ValueAmount'
       */
      valueAmount: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.FinancialFact';
    status: 'ACTIVE';
    titleProperty: 'factId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinancialFact = {
  type: 'object',
  apiName: 'FinancialFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'factId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinancialFact',
  },
} satisfies FinancialFact & { internalDoNotUseMetadata: { rid: string } } as FinancialFact;
