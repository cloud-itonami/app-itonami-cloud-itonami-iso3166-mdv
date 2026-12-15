import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceGovernanceCheck } from './ComplianceGovernanceCheck.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegulatoryFact {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuingAuthority'
    | 'lastVerifiedTimestamp'
    | 'regulationName'
    | 'sourceDomain'
    | 'updatedAt'
    | 'validationDigest'
    | 'verified';

  export interface Links {
    readonly governanceCheck: ComplianceGovernanceCheck.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedTimestamp'
     */
    readonly lastVerifiedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationName'
     */
    readonly regulationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceDomain'
     */
    readonly sourceDomain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Verified'
     */
    readonly verified: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatoryFact, RegulatoryFact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryFact.Props = keyof RegulatoryFact.Props,
  > = $Osdk.Instance<RegulatoryFact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryFact.Props = keyof RegulatoryFact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryFact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryFact';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryFact.ObjectSet;
    props: RegulatoryFact.Props;
    linksType: RegulatoryFact.Links;
    strictProps: RegulatoryFact.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RegulatoryFact';
    description: 'A verified regulatory fact or citation grounded in Maldives government domains.';
    displayName: 'Regulatory Fact';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governanceCheck: $ObjectMetadata.Link<ComplianceGovernanceCheck, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedTimestamp'
       */
      lastVerifiedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationName'
       */
      regulationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceDomain'
       */
      sourceDomain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verified'
       */
      verified: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatoryFact';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryFact = {
  type: 'object',
  apiName: 'RegulatoryFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryFact',
  },
} satisfies RegulatoryFact & { internalDoNotUseMetadata: { rid: string } } as RegulatoryFact;
