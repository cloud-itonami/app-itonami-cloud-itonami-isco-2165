import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagBoundaryDiscrepancy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    discrepancyType: {
      displayName: 'DiscrepancyType';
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
    offsetDistanceMeters: {
      displayName: 'OffsetDistanceMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    requiresSurveyorSignOff: {
      displayName: 'RequiresSurveyorSignOff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Documents an inconsistency between recorded boundary positions and physical markers, assigning severity and sign-off requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly discrepancyType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly offsetDistanceMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly requiresSurveyorSignOff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Documents an inconsistency between recorded boundary positions and physical markers, assigning severity and sign-off requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagBoundaryDiscrepancy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagBoundaryDiscrepancy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Documents an inconsistency between recorded boundary positions and physical markers, assigning severity and sign-off requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"string">} discrepancyType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [offsetDistanceMeters]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresSurveyorSignOff]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagBoundaryDiscrepancy extends ActionDefinition<flagBoundaryDiscrepancy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagBoundaryDiscrepancy';
    description: 'Documents an inconsistency between recorded boundary positions and physical markers, assigning severity and sign-off requirements.';
    displayName: 'Flag Boundary Discrepancy';
    modifiedEntities: {
      BoundaryDiscrepancyReport: {
        created: true;
        modified: false;
      };
    };
    parameters: flagBoundaryDiscrepancy.ParamsDefinition;
    rid: 'ri.action.flag-boundary-discrepancy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-boundary-discrepancy';

    signatures: flagBoundaryDiscrepancy.Signatures;
  };
  apiName: 'flagBoundaryDiscrepancy';
  type: 'action';
  unsanitizedApiName: 'flag-boundary-discrepancy';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagBoundaryDiscrepancy: flagBoundaryDiscrepancy = {
  apiName: 'flagBoundaryDiscrepancy',
  type: 'action',
  unsanitizedApiName: 'flag-boundary-discrepancy',
  osdkMetadata: $osdkMetadata,
};
