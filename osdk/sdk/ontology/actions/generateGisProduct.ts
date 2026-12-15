import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateGisProduct {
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    geodeticAccuracyMeters: {
      displayName: 'GeodeticAccuracyMeters';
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
    isApprovedForRelease: {
      displayName: 'IsApprovedForRelease';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectionSystem: {
      displayName: 'ProjectionSystem';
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
   * Derives a map or GIS deliverable from one or more completed survey records and computes positional accuracy.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly geodeticAccuracyMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApprovedForRelease?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly projectionSystem: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derives a map or GIS deliverable from one or more completed survey records and computes positional accuracy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateGisProduct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateGisProduct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives a map or GIS deliverable from one or more completed survey records and computes positional accuracy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"double">} [geodeticAccuracyMeters]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApprovedForRelease]
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"string">} projectionSystem
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateGisProduct extends ActionDefinition<generateGisProduct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateGisProduct';
    description: 'Derives a map or GIS deliverable from one or more completed survey records and computes positional accuracy.';
    displayName: 'Generate GIS Product';
    modifiedEntities: {
      GisProduct: {
        created: true;
        modified: false;
      };
    };
    parameters: generateGisProduct.ParamsDefinition;
    rid: 'ri.action.generate-gis-product';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-gis-product';

    signatures: generateGisProduct.Signatures;
  };
  apiName: 'generateGisProduct';
  type: 'action';
  unsanitizedApiName: 'generate-gis-product';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateGisProduct: generateGisProduct = {
  apiName: 'generateGisProduct',
  type: 'action',
  unsanitizedApiName: 'generate-gis-product',
  osdkMetadata: $osdkMetadata,
};
