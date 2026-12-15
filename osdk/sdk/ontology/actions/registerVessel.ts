import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVessel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildYear: {
      displayName: 'BuildYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadweightCapacity: {
      displayName: 'DeadweightCapacity';
      multiplicity: false;
      nullable: true;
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
    flagState: {
      displayName: 'FlagState';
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
    grossTonnage: {
      displayName: 'GrossTonnage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    imoNumber: {
      displayName: 'ImoNumber';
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
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new cargo or container vessel into the maritime freight operations registry.
   */
  export interface Params {
    readonly buildYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadweightCapacity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagState?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossTonnage: ActionParam.PrimitiveType<'double'>;

    readonly imoNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new cargo or container vessel into the maritime freight operations registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVessel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVessel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new cargo or container vessel into the maritime freight operations registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [buildYear]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [deadweightCapacity]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flagState]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossTonnage
 * @param {ActionParam.PrimitiveType<"string">} imoNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 */
export interface registerVessel extends ActionDefinition<registerVessel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVessel';
    description: 'Register a new cargo or container vessel into the maritime freight operations registry.';
    displayName: 'Register Vessel';
    modifiedEntities: {
      VesselRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVessel.ParamsDefinition;
    rid: 'ri.action.register-vessel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vessel';

    signatures: registerVessel.Signatures;
  };
  apiName: 'registerVessel';
  type: 'action';
  unsanitizedApiName: 'register-vessel';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVessel: registerVessel = {
  apiName: 'registerVessel',
  type: 'action',
  unsanitizedApiName: 'register-vessel',
  osdkMetadata: $osdkMetadata,
};
