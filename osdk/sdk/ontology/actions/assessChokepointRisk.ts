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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chokepointId: {
      displayName: 'ChokepointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    dependencyType: {
      displayName: 'DependencyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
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
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    substitutability: {
      displayName: 'Substitutability';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Recomputes the risk score for a supply chokepoint based on issuer exposure concentration, substitutability analysis, and geographic risk factors.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chokepointId: ActionParam.PrimitiveType<'string'>;

    readonly chokepointName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geographicRegion?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly substitutability?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes the risk score for a supply chokepoint based on issuer exposure concentration, substitutability analysis, and geographic risk factors.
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
 * Recomputes the risk score for a supply chokepoint based on issuer exposure concentration, substitutability analysis, and geographic risk factors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chokepointId
 * @param {ActionParam.PrimitiveType<"string">} chokepointName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dependencyType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [geographicRegion]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"double">} [substitutability]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessChokepointRisk extends ActionDefinition<assessChokepointRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessChokepointRisk';
    description: 'Recomputes the risk score for a supply chokepoint based on issuer exposure concentration, substitutability analysis, and geographic risk factors.';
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
