import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCargoManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cargoDescription: {
      displayName: 'CargoDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cargoWeightTonnes: {
      displayName: 'CargoWeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    containerCount: {
      displayName: 'ContainerCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardousMaterialFlag: {
      displayName: 'HazardousMaterialFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestDate: {
      displayName: 'ManifestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestNumber: {
      displayName: 'ManifestNumber';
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
   * File a new cargo manifest document for an upcoming voyage.
   */
  export interface Params {
    readonly cargoDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly cargoWeightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly containerCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardousMaterialFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File a new cargo manifest document for an upcoming voyage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCargoManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCargoManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File a new cargo manifest document for an upcoming voyage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cargoDescription]
 * @param {ActionParam.PrimitiveType<"double">} cargoWeightTonnes
 * @param {ActionParam.PrimitiveType<"integer">} containerCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hazardousMaterialFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} [manifestDate]
 * @param {ActionParam.PrimitiveType<"string">} manifestNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileCargoManifest extends ActionDefinition<fileCargoManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCargoManifest';
    description: 'File a new cargo manifest document for an upcoming voyage.';
    displayName: 'File Cargo Manifest';
    modifiedEntities: {
      CargoManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCargoManifest.ParamsDefinition;
    rid: 'ri.action.file-cargo-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-cargo-manifest';

    signatures: fileCargoManifest.Signatures;
  };
  apiName: 'fileCargoManifest';
  type: 'action';
  unsanitizedApiName: 'file-cargo-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCargoManifest: fileCargoManifest = {
  apiName: 'fileCargoManifest',
  type: 'action',
  unsanitizedApiName: 'file-cargo-manifest',
  osdkMetadata: $osdkMetadata,
};
