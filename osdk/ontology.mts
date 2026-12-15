import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5012 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVesselRecord = defineObject({
  apiName: "VesselRecord",
  displayName: "Vessel Record",
  pluralDisplayName: "Vessel Records",
  description: "A cargo or container vessel registered for sea and coastal freight operations under ISIC 5012.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoNumber: str(),
    vesselName: str(),
    grossTonnage: dbl(),
    deadweightCapacity: int(),
    flagState: str(),
    buildYear: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCargoManifest = defineObject({
  apiName: "CargoManifest",
  displayName: "Cargo Manifest",
  pluralDisplayName: "Cargo Manifests",
  description: "A manifest document listing cargo items loaded onto a vessel for a specific voyage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestNumber: str(),
    cargoWeightTonnes: dbl(),
    containerCount: int(),
    hazardousMaterialFlag: bool(),
    manifestDate: ts(),
    cargoDescription: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPortBerth = defineObject({
  apiName: "PortBerth",
  displayName: "Port Berth",
  pluralDisplayName: "Port Berths",
  description: "A physical berth or docking position at a port available for vessel scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    portCode: str(),
    berthName: str(),
    maxVesselLength: dbl(),
    operationalStatus: str(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoyageSchedule = defineObject({
  apiName: "VoyageSchedule",
  displayName: "Voyage Schedule",
  pluralDisplayName: "Voyage Schedules",
  description: "A scheduled voyage linking a vessel, cargo manifest, and port berth assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voyageNumber: str(),
    departurePort: str(),
    arrivalPort: str(),
    scheduledDeparture: ts(),
    scheduledArrival: ts(),
    voyageStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaworthinessConcern = defineObject({
  apiName: "SeaworthinessConcern",
  displayName: "Seaworthiness Concern",
  pluralDisplayName: "Seaworthiness Concerns",
  description: "A flagged safety or compliance concern related to vessel seaworthiness or cargo safety.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    reportedDate: ts(),
    resolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceContractor = defineObject({
  apiName: "MaintenanceContractor",
  displayName: "Maintenance Contractor",
  pluralDisplayName: "Maintenance Contractors",
  description: "A registered contractor engaged for vessel maintenance and repair services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractorName: str(),
    licenseNumber: str(),
    serviceRegion: str(),
    certificationExpiry: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselCarriesManifest = defineLink({
  apiName: "vesselCarriesManifest",
  one: {
    object: objVesselRecord,
    metadata: {
      apiName: "carriedManifests",
      displayName: "carriedManifests",
      pluralDisplayName: "carriedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCargoManifest,
    metadata: {
      apiName: "carryingVessel",
      displayName: "carryingVessel",
      pluralDisplayName: "carryingVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVoyageAssignsBerth = defineLink({
  apiName: "voyageAssignsBerth",
  one: {
    object: objVoyageSchedule,
    metadata: {
      apiName: "assignedBerths",
      displayName: "assignedBerths",
      pluralDisplayName: "assignedBerths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortBerth,
    metadata: {
      apiName: "assignedVoyages",
      displayName: "assignedVoyages",
      pluralDisplayName: "assignedVoyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVoyageUsesVessel = defineLink({
  apiName: "voyageUsesVessel",
  one: {
    object: objVoyageSchedule,
    metadata: {
      apiName: "usedVessels",
      displayName: "usedVessels",
      pluralDisplayName: "usedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselRecord,
    metadata: {
      apiName: "usedInVoyages",
      displayName: "usedInVoyages",
      pluralDisplayName: "usedInVoyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselHasConcern = defineLink({
  apiName: "vesselHasConcern",
  one: {
    object: objVesselRecord,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeaworthinessConcern,
    metadata: {
      apiName: "concernedVessel",
      displayName: "concernedVessel",
      pluralDisplayName: "concernedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractorServicesVessel = defineLink({
  apiName: "contractorServicesVessel",
  one: {
    object: objMaintenanceContractor,
    metadata: {
      apiName: "servicedVessels",
      displayName: "servicedVessels",
      pluralDisplayName: "servicedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselRecord,
    metadata: {
      apiName: "servicingContractor",
      displayName: "servicingContractor",
      pluralDisplayName: "servicingContractor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVessel = defineCreateObjectAction({
  objectType: objVesselRecord,
  apiName: "register-vessel",
  displayName: "Register Vessel",
  description: "Register a new cargo or container vessel into the maritime freight operations registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    imoNumber: reqStr(),
    vesselName: reqStr(),
    grossTonnage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCargoManifest = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "file-cargo-manifest",
  displayName: "File Cargo Manifest",
  description: "File a new cargo manifest document for an upcoming voyage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestNumber: reqStr(),
    cargoWeightTonnes: reqDbl(),
    containerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleVoyage = defineCreateObjectAction({
  objectType: objVoyageSchedule,
  apiName: "schedule-voyage",
  displayName: "Schedule Voyage",
  description: "Create and schedule a new voyage with departure and arrival port assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voyageNumber: reqStr(),
    departurePort: reqStr(),
    arrivalPort: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSeaworthinessConcern = defineCreateObjectAction({
  objectType: objSeaworthinessConcern,
  apiName: "flag-seaworthiness-concern",
  displayName: "Flag Seaworthiness Concern",
  description: "Raise a safety or compliance concern against a vessel for review and resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    reportedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveConcern = defineCreateObjectAction({
  objectType: objSeaworthinessConcern,
  apiName: "resolve-concern",
  displayName: "Resolve Concern",
  description: "Mark a seaworthiness concern as resolved with resolution notes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    reportedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyContractor = defineCreateObjectAction({
  objectType: objMaintenanceContractor,
  apiName: "certify-contractor",
  displayName: "Certify Contractor",
  description: "Update or renew a maintenance contractor's certification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractorName: reqStr(),
    licenseNumber: reqStr(),
    serviceRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
