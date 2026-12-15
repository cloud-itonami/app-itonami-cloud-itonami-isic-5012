import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VesselRecord } from './VesselRecord.js';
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

export namespace CargoManifest {
  export type PropertyKeys =
    | 'cargoDescription'
    | 'cargoWeightTonnes'
    | 'containerCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazardousMaterialFlag'
    | 'manifestDate'
    | 'manifestNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly carryingVessel: $SingleLinkAccessor<VesselRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CargoDescription'
     */
    readonly cargoDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CargoWeightTonnes'
     */
    readonly cargoWeightTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContainerCount'
     */
    readonly containerCount: $PropType['integer'] | undefined;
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
     *   display name: 'HazardousMaterialFlag'
     */
    readonly hazardousMaterialFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestDate'
     */
    readonly manifestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestNumber'
     */
    readonly manifestNumber: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CargoManifest, CargoManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoManifest.Props = keyof CargoManifest.Props,
  > = $Osdk.Instance<CargoManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoManifest.Props = keyof CargoManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CargoManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CargoManifest';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CargoManifest.ObjectSet;
    props: CargoManifest.Props;
    linksType: CargoManifest.Links;
    strictProps: CargoManifest.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CargoManifest';
    description: 'A manifest document listing cargo items loaded onto a vessel for a specific voyage.';
    displayName: 'Cargo Manifest';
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
      carryingVessel: $ObjectMetadata.Link<VesselRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CargoDescription'
       */
      cargoDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CargoWeightTonnes'
       */
      cargoWeightTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContainerCount'
       */
      containerCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'HazardousMaterialFlag'
       */
      hazardousMaterialFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestDate'
       */
      manifestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestNumber'
       */
      manifestNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.CargoManifest';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CargoManifest = {
  type: 'object',
  apiName: 'CargoManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CargoManifest',
  },
} satisfies CargoManifest & { internalDoNotUseMetadata: { rid: string } } as CargoManifest;
