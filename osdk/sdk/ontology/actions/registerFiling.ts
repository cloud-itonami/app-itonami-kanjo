import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessionNumber: {
      displayName: 'AccessionNumber';
      multiplicity: false;
      nullable: true;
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
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    formType: {
      displayName: 'FormType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdiction: {
      displayName: 'Jurisdiction';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regulatorCode: {
      displayName: 'RegulatorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Ingest a new regulatory filing from SEC EDGAR, JP EDINET, UK Companies House, or EU OAM and register it as a content-addressed Kotoba Datom.
   */
  export interface Params {
    readonly accessionNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly formType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdiction?: ActionParam.PrimitiveType<'string'> | null;

    readonly regulatorCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new regulatory filing from SEC EDGAR, JP EDINET, UK Companies House, or EU OAM and register it as a content-addressed Kotoba Datom.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new regulatory filing from SEC EDGAR, JP EDINET, UK Companies House, or EU OAM and register it as a content-addressed Kotoba Datom.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accessionNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingDate
 * @param {ActionParam.PrimitiveType<"string">} formType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [jurisdiction]
 * @param {ActionParam.PrimitiveType<"string">} regulatorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFiling extends ActionDefinition<registerFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFiling';
    description: 'Ingest a new regulatory filing from SEC EDGAR, JP EDINET, UK Companies House, or EU OAM and register it as a content-addressed Kotoba Datom.';
    displayName: 'Register Filing';
    modifiedEntities: {
      FilingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFiling.ParamsDefinition;
    rid: 'ri.action.register-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-filing';

    signatures: registerFiling.Signatures;
  };
  apiName: 'registerFiling';
  type: 'action';
  unsanitizedApiName: 'register-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFiling: registerFiling = {
  apiName: 'registerFiling',
  type: 'action',
  unsanitizedApiName: 'register-filing',
  osdkMetadata: $osdkMetadata,
};
