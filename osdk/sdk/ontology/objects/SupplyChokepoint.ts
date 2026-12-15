import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IssuerEntity } from './IssuerEntity.js';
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

export namespace SupplyChokepoint {
  export type PropertyKeys =
    | 'affectedIssuerCount'
    | 'chokepointName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'geographicRegion'
    | 'governanceStatus'
    | 'isCritical'
    | 'lastAssessedAt'
    | 'riskSeverity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly exposedIssuers: IssuerEntity.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedIssuerCount'
     */
    readonly affectedIssuerCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChokepointName'
     */
    readonly chokepointName: $PropType['string'] | undefined;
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
     *   display name: 'GeographicRegion'
     */
    readonly geographicRegion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCritical'
     */
    readonly isCritical: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAssessedAt'
     */
    readonly lastAssessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskSeverity'
     */
    readonly riskSeverity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SupplyChokepoint, SupplyChokepoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyChokepoint.Props = keyof SupplyChokepoint.Props,
  > = $Osdk.Instance<SupplyChokepoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyChokepoint.Props = keyof SupplyChokepoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyChokepoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyChokepoint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyChokepoint.ObjectSet;
    props: SupplyChokepoint.Props;
    linksType: SupplyChokepoint.Links;
    strictProps: SupplyChokepoint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SupplyChokepoint';
    description: 'A critical dependency node in the Kabuto supply-chain graph that intersects with Kanjo financial disclosures, linking financial exposure to supply-chain risk.';
    displayName: 'Supply Chokepoint (供給関所)';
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
      exposedIssuers: $ObjectMetadata.Link<IssuerEntity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedIssuerCount'
       */
      affectedIssuerCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChokepointName'
       */
      chokepointName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GeographicRegion'
       */
      geographicRegion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCritical'
       */
      isCritical: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAssessedAt'
       */
      lastAssessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskSeverity'
       */
      riskSeverity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SupplyChokepoint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyChokepoint = {
  type: 'object',
  apiName: 'SupplyChokepoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyChokepoint',
  },
} satisfies SupplyChokepoint & { internalDoNotUseMetadata: { rid: string } } as SupplyChokepoint;
