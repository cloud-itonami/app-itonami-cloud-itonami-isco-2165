import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createSurveyRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    controlPointCount: {
      displayName: 'ControlPointCount';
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
    fieldSafetyScore: {
      displayName: 'FieldSafetyScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFieldComplete: {
      displayName: 'IsFieldComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyCode: {
      displayName: 'SurveyCode';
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
   * Initiates a new field survey record with site metadata and begins geodetic data collection.
   */
  export interface Params {
    readonly collectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly controlPointCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldSafetyScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFieldComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly surveyCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new field survey record with site metadata and begins geodetic data collection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createSurveyRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createSurveyRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new field survey record with site metadata and begins geodetic data collection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} collectedAt
 * @param {ActionParam.PrimitiveType<"integer">} [controlPointCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fieldSafetyScore]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFieldComplete]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"string">} surveyCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createSurveyRecord extends ActionDefinition<createSurveyRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSurveyRecord';
    description: 'Initiates a new field survey record with site metadata and begins geodetic data collection.';
    displayName: 'Create Survey Record';
    modifiedEntities: {
      SurveyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createSurveyRecord.ParamsDefinition;
    rid: 'ri.action.create-survey-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-survey-record';

    signatures: createSurveyRecord.Signatures;
  };
  apiName: 'createSurveyRecord';
  type: 'action';
  unsanitizedApiName: 'create-survey-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createSurveyRecord: createSurveyRecord = {
  apiName: 'createSurveyRecord',
  type: 'action',
  unsanitizedApiName: 'create-survey-record',
  osdkMetadata: $osdkMetadata,
};
