import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FilingRecord } from './FilingRecord.js';
import type { ConceptDictionaryEntry } from './ConceptDictionaryEntry.js';
import type { IntelReport } from './IntelReport.js';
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
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fiscalPeriod'
    | 'governanceStatus'
    | 'normalizedValue'
    | 'reportedCurrency'
    | 'reportedValue'
    | 'statementType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conceptEntries: ConceptDictionaryEntry.ObjectSet;
    readonly filingRecord: $SingleLinkAccessor<FilingRecord>;
    readonly intelReport: $SingleLinkAccessor<IntelReport>;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiscalPeriod'
     */
    readonly fiscalPeriod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NormalizedValue'
     */
    readonly normalizedValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportedCurrency'
     */
    readonly reportedCurrency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportedValue'
     */
    readonly reportedValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatementType'
     */
    readonly statementType: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinancialFact.ObjectSet;
    props: FinancialFact.Props;
    linksType: FinancialFact.Links;
    strictProps: FinancialFact.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FinancialFact';
    description: 'A single normalized line-item from a financial statement, mapped to a canonical Kotoba concept so that JP-GAAP, US-GAAP, and IFRS values are comparable.';
    displayName: 'Financial Fact (財務事実)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      conceptEntries: $ObjectMetadata.Link<ConceptDictionaryEntry, true>;
      filingRecord: $ObjectMetadata.Link<FilingRecord, false>;
      intelReport: $ObjectMetadata.Link<IntelReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiscalPeriod'
       */
      fiscalPeriod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NormalizedValue'
       */
      normalizedValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportedCurrency'
       */
      reportedCurrency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportedValue'
       */
      reportedValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatementType'
       */
      statementType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FinancialFact';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinancialFact = {
  type: 'object',
  apiName: 'FinancialFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinancialFact',
  },
} satisfies FinancialFact & { internalDoNotUseMetadata: { rid: string } } as FinancialFact;
