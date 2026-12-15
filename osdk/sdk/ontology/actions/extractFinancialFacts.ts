import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractFinancialFacts {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalConcept: {
      displayName: 'CanonicalConcept';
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
    fiscalPeriod: {
      displayName: 'FiscalPeriod';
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
    normalizedValue: {
      displayName: 'NormalizedValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    reportedCurrency: {
      displayName: 'ReportedCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedValue: {
      displayName: 'ReportedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    statementType: {
      displayName: 'StatementType';
      multiplicity: false;
      nullable: true;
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
   * Parse XBRL line items from a registered filing and create normalized FinancialFact Datoms mapped to canonical Kotoba concepts.
   */
  export interface Params {
    readonly canonicalConcept: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalPeriod?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly normalizedValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly reportedCurrency: ActionParam.PrimitiveType<'string'>;

    readonly reportedValue: ActionParam.PrimitiveType<'double'>;

    readonly statementType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parse XBRL line items from a registered filing and create normalized FinancialFact Datoms mapped to canonical Kotoba concepts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractFinancialFacts.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractFinancialFacts.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parse XBRL line items from a registered filing and create normalized FinancialFact Datoms mapped to canonical Kotoba concepts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalConcept
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fiscalPeriod]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [normalizedValue]
 * @param {ActionParam.PrimitiveType<"string">} reportedCurrency
 * @param {ActionParam.PrimitiveType<"double">} reportedValue
 * @param {ActionParam.PrimitiveType<"string">} [statementType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractFinancialFacts extends ActionDefinition<extractFinancialFacts.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractFinancialFacts';
    description: 'Parse XBRL line items from a registered filing and create normalized FinancialFact Datoms mapped to canonical Kotoba concepts.';
    displayName: 'Extract Financial Facts';
    modifiedEntities: {
      FinancialFact: {
        created: true;
        modified: false;
      };
    };
    parameters: extractFinancialFacts.ParamsDefinition;
    rid: 'ri.action.extract-financial-facts';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-financial-facts';

    signatures: extractFinancialFacts.Signatures;
  };
  apiName: 'extractFinancialFacts';
  type: 'action';
  unsanitizedApiName: 'extract-financial-facts';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractFinancialFacts: extractFinancialFacts = {
  apiName: 'extractFinancialFacts',
  type: 'action',
  unsanitizedApiName: 'extract-financial-facts',
  osdkMetadata: $osdkMetadata,
};
