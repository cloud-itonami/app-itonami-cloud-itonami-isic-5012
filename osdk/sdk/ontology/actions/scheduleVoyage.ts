import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleVoyage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalPort: {
      displayName: 'ArrivalPort';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departurePort: {
      displayName: 'DeparturePort';
      multiplicity: false;
      nullable: false;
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
    scheduledArrival: {
      displayName: 'ScheduledArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledDeparture: {
      displayName: 'ScheduledDeparture';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    voyageNumber: {
      displayName: 'VoyageNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voyageStatus: {
      displayName: 'VoyageStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Create and schedule a new voyage with departure and arrival port assignments.
   */
  export interface Params {
    readonly arrivalPort: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departurePort: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scheduledArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledDeparture?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageNumber: ActionParam.PrimitiveType<'string'>;

    readonly voyageStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and schedule a new voyage with departure and arrival port assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleVoyage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleVoyage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and schedule a new voyage with departure and arrival port assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrivalPort
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departurePort
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledArrival]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDeparture]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voyageNumber
 * @param {ActionParam.PrimitiveType<"string">} [voyageStatus]
 */
export interface scheduleVoyage extends ActionDefinition<scheduleVoyage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleVoyage';
    description: 'Create and schedule a new voyage with departure and arrival port assignments.';
    displayName: 'Schedule Voyage';
    modifiedEntities: {
      VoyageSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleVoyage.ParamsDefinition;
    rid: 'ri.action.schedule-voyage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-voyage';

    signatures: scheduleVoyage.Signatures;
  };
  apiName: 'scheduleVoyage';
  type: 'action';
  unsanitizedApiName: 'schedule-voyage';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleVoyage: scheduleVoyage = {
  apiName: 'scheduleVoyage',
  type: 'action',
  unsanitizedApiName: 'schedule-voyage',
  osdkMetadata: $osdkMetadata,
};
