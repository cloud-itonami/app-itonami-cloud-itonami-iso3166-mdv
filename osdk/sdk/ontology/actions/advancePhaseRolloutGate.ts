import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePhaseRolloutGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalRequired: {
      displayName: 'ApprovalRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    gateStatus: {
      displayName: 'GateStatus';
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
    lastTransitionTimestamp: {
      displayName: 'LastTransitionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transitionReason: {
      displayName: 'TransitionReason';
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
   * Transitions the rollout gate to the next phase (0->1->2->3) with optional human approval.
   */
  export interface Params {
    readonly approvalRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastTransitionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transitionReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the rollout gate to the next phase (0->1->2->3) with optional human approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePhaseRolloutGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePhaseRolloutGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the rollout gate to the next phase (0->1->2->3) with optional human approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} approvalRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTransitionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [transitionReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePhaseRolloutGate extends ActionDefinition<advancePhaseRolloutGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePhaseRolloutGate';
    description: 'Transitions the rollout gate to the next phase (0->1->2->3) with optional human approval.';
    displayName: 'Advance Phase Rollout Gate';
    modifiedEntities: {
      PhaseRolloutGate: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePhaseRolloutGate.ParamsDefinition;
    rid: 'ri.action.advance-phase-rollout-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-phase-rollout-gate';

    signatures: advancePhaseRolloutGate.Signatures;
  };
  apiName: 'advancePhaseRolloutGate';
  type: 'action';
  unsanitizedApiName: 'advance-phase-rollout-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePhaseRolloutGate: advancePhaseRolloutGate = {
  apiName: 'advancePhaseRolloutGate',
  type: 'action',
  unsanitizedApiName: 'advance-phase-rollout-gate',
  osdkMetadata: $osdkMetadata,
};
