import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatutoryRequirement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3Code: {
      displayName: 'Iso3Code';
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
    requirementText: {
      displayName: 'RequirementText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statuteCategory: {
      displayName: 'StatuteCategory';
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
   * Marks a StatutoryRequirement as verified after confirming it against the cited source URL.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3Code: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requirementText: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly statuteCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a StatutoryRequirement as verified after confirming it against the cited source URL.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatutoryRequirement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatutoryRequirement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a StatutoryRequirement as verified after confirming it against the cited source URL.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3Code
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} requirementText
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} statuteCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStatutoryRequirement extends ActionDefinition<verifyStatutoryRequirement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatutoryRequirement';
    description: 'Marks a StatutoryRequirement as verified after confirming it against the cited source URL.';
    displayName: 'Verify Statutory Requirement';
    modifiedEntities: {
      StatutoryRequirement: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatutoryRequirement.ParamsDefinition;
    rid: 'ri.action.verify-statutory-requirement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statutory-requirement';

    signatures: verifyStatutoryRequirement.Signatures;
  };
  apiName: 'verifyStatutoryRequirement';
  type: 'action';
  unsanitizedApiName: 'verify-statutory-requirement';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatutoryRequirement: verifyStatutoryRequirement = {
  apiName: 'verifyStatutoryRequirement',
  type: 'action',
  unsanitizedApiName: 'verify-statutory-requirement',
  osdkMetadata: $osdkMetadata,
};
