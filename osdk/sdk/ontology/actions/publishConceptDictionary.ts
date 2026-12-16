import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishConceptDictionary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalConcept: {
      displayName: 'CanonicalConcept';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entryId: {
      displayName: 'EntryId';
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
    factId: {
      displayName: 'FactId';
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
    isAutoMapped: {
      displayName: 'IsAutoMapped';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMappedAt: {
      displayName: 'LastMappedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mappingConfidence: {
      displayName: 'MappingConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    sourceGaap: {
      displayName: 'SourceGaap';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceTag: {
      displayName: 'SourceTag';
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
   * Publishes a batch of concept dictionary entries to the kotoba mesh, making canonical XBRL-to-kotoba mappings available to downstream consumers.
   */
  export interface Params {
    readonly canonicalConcept: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutoMapped?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMappedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mappingConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceGaap: ActionParam.PrimitiveType<'string'>;

    readonly sourceTag: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a batch of concept dictionary entries to the kotoba mesh, making canonical XBRL-to-kotoba mappings available to downstream consumers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishConceptDictionary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishConceptDictionary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a batch of concept dictionary entries to the kotoba mesh, making canonical XBRL-to-kotoba mappings available to downstream consumers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} canonicalConcept
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [factId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutoMapped]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMappedAt]
 * @param {ActionParam.PrimitiveType<"double">} [mappingConfidence]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceGaap
 * @param {ActionParam.PrimitiveType<"string">} sourceTag
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishConceptDictionary extends ActionDefinition<publishConceptDictionary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishConceptDictionary';
    description: 'Publishes a batch of concept dictionary entries to the kotoba mesh, making canonical XBRL-to-kotoba mappings available to downstream consumers.';
    displayName: 'Publish Concept Dictionary';
    modifiedEntities: {
      ConceptDictionaryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: publishConceptDictionary.ParamsDefinition;
    rid: 'ri.action.publish-concept-dictionary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-concept-dictionary';

    signatures: publishConceptDictionary.Signatures;
  };
  apiName: 'publishConceptDictionary';
  type: 'action';
  unsanitizedApiName: 'publish-concept-dictionary';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishConceptDictionary: publishConceptDictionary = {
  apiName: 'publishConceptDictionary',
  type: 'action',
  unsanitizedApiName: 'publish-concept-dictionary',
  osdkMetadata: $osdkMetadata,
};
