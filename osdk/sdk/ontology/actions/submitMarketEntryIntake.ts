import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMarketEntryIntake {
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
    estimatedContractValue: {
      displayName: 'EstimatedContractValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    procurementCategory: {
      displayName: 'ProcurementCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    submitterName: {
      displayName: 'SubmitterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submitterRegistrationNumber: {
      displayName: 'SubmitterRegistrationNumber';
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
   * Creates a new market-entry intake record and triggers the StateGraph pipeline (intake -> advise -> govern -> decide).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedContractValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procurementCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly submitterName: ActionParam.PrimitiveType<'string'>;

    readonly submitterRegistrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry intake record and triggers the StateGraph pipeline (intake -> advise -> govern -> decide).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMarketEntryIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMarketEntryIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry intake record and triggers the StateGraph pipeline (intake -> advise -> govern -> decide).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedContractValue]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [procurementCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} submitterName
 * @param {ActionParam.PrimitiveType<"string">} submitterRegistrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMarketEntryIntake extends ActionDefinition<submitMarketEntryIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMarketEntryIntake';
    description: 'Creates a new market-entry intake record and triggers the StateGraph pipeline (intake -> advise -> govern -> decide).';
    displayName: 'Submit Market-Entry Intake';
    modifiedEntities: {
      MarketEntryIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMarketEntryIntake.ParamsDefinition;
    rid: 'ri.action.submit-market-entry-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-market-entry-intake';

    signatures: submitMarketEntryIntake.Signatures;
  };
  apiName: 'submitMarketEntryIntake';
  type: 'action';
  unsanitizedApiName: 'submit-market-entry-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMarketEntryIntake: submitMarketEntryIntake = {
  apiName: 'submitMarketEntryIntake',
  type: 'action',
  unsanitizedApiName: 'submit-market-entry-intake',
  osdkMetadata: $osdkMetadata,
};
