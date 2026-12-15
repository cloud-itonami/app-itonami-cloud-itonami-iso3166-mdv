import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderMarketEntryDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedTimestamp: {
      displayName: 'DecidedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionCode: {
      displayName: 'DecisionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionRationale: {
      displayName: 'DecisionRationale';
      multiplicity: false;
      nullable: true;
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Produces the final commit, hold, or request-approval decision from the aggregated governance check results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionCode: ActionParam.PrimitiveType<'string'>;

    readonly decisionRationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict: ActionParam.PrimitiveType<'string'>;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces the final commit, hold, or request-approval decision from the aggregated governance check results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderMarketEntryDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderMarketEntryDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces the final commit, hold, or request-approval decision from the aggregated governance check results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} decisionCode
 * @param {ActionParam.PrimitiveType<"string">} [decisionRationale]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorVerdict
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderMarketEntryDecision extends ActionDefinition<renderMarketEntryDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderMarketEntryDecision';
    description: 'Produces the final commit, hold, or request-approval decision from the aggregated governance check results.';
    displayName: 'Render Market-Entry Decision';
    modifiedEntities: {
      MarketEntryDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderMarketEntryDecision.ParamsDefinition;
    rid: 'ri.action.render-market-entry-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-market-entry-decision';

    signatures: renderMarketEntryDecision.Signatures;
  };
  apiName: 'renderMarketEntryDecision';
  type: 'action';
  unsanitizedApiName: 'render-market-entry-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderMarketEntryDecision: renderMarketEntryDecision = {
  apiName: 'renderMarketEntryDecision',
  type: 'action',
  unsanitizedApiName: 'render-market-entry-decision',
  osdkMetadata: $osdkMetadata,
};
