import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessChokepointRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedIssuerCount: {
      displayName: 'AffectedIssuerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    chokepointName: {
      displayName: 'ChokepointName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geographicRegion: {
      displayName: 'GeographicRegion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCritical: {
      displayName: 'IsCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    riskSeverity: {
      displayName: 'RiskSeverity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-evaluate the risk severity and issuer exposure for a supply chokepoint by cross-referencing Kabuto dependency-graph data with Kanjo financial disclosures.
   */
  export interface Params {
    readonly affectedIssuerCount: ActionParam.PrimitiveType<'integer'>;

    readonly chokepointName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geographicRegion?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly riskSeverity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-evaluate the risk severity and issuer exposure for a supply chokepoint by cross-referencing Kabuto dependency-graph data with Kanjo financial disclosures.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessChokepointRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessChokepointRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-evaluate the risk severity and issuer exposure for a supply chokepoint by cross-referencing Kabuto dependency-graph data with Kanjo financial disclosures.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedIssuerCount
 * @param {ActionParam.PrimitiveType<"string">} chokepointName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [geographicRegion]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCritical]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"integer">} riskSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessChokepointRisk extends ActionDefinition<assessChokepointRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessChokepointRisk';
    description: 'Re-evaluate the risk severity and issuer exposure for a supply chokepoint by cross-referencing Kabuto dependency-graph data with Kanjo financial disclosures.';
    displayName: 'Assess Chokepoint Risk';
    modifiedEntities: {
      SupplyChokepoint: {
        created: true;
        modified: false;
      };
    };
    parameters: assessChokepointRisk.ParamsDefinition;
    rid: 'ri.action.assess-chokepoint-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-chokepoint-risk';

    signatures: assessChokepointRisk.Signatures;
  };
  apiName: 'assessChokepointRisk';
  type: 'action';
  unsanitizedApiName: 'assess-chokepoint-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessChokepointRisk: assessChokepointRisk = {
  apiName: 'assessChokepointRisk',
  type: 'action',
  unsanitizedApiName: 'assess-chokepoint-risk',
  osdkMetadata: $osdkMetadata,
};
