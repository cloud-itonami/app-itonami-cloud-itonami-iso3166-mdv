import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRegulatoryFact {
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedTimestamp: {
      displayName: 'LastVerifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regulationName: {
      displayName: 'RegulationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceDomain: {
      displayName: 'SourceDomain';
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Re-verifies a regulatory fact against its cited government source domain and updates the verification timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regulationName: ActionParam.PrimitiveType<'string'>;

    readonly sourceDomain: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verifies a regulatory fact against its cited government source domain and updates the verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRegulatoryFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRegulatoryFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verifies a regulatory fact against its cited government source domain and updates the verification timestamp.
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
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} regulationName
 * @param {ActionParam.PrimitiveType<"string">} sourceDomain
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface verifyRegulatoryFact extends ActionDefinition<verifyRegulatoryFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRegulatoryFact';
    description: 'Re-verifies a regulatory fact against its cited government source domain and updates the verification timestamp.';
    displayName: 'Verify Regulatory Fact';
    modifiedEntities: {
      RegulatoryFact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRegulatoryFact.ParamsDefinition;
    rid: 'ri.action.verify-regulatory-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-regulatory-fact';

    signatures: verifyRegulatoryFact.Signatures;
  };
  apiName: 'verifyRegulatoryFact';
  type: 'action';
  unsanitizedApiName: 'verify-regulatory-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRegulatoryFact: verifyRegulatoryFact = {
  apiName: 'verifyRegulatoryFact',
  type: 'action',
  unsanitizedApiName: 'verify-regulatory-fact',
  osdkMetadata: $osdkMetadata,
};
