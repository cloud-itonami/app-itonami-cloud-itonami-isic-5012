export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5012" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-501-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seacoastalfreighttransport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5012" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sea & Coastal Freight Water Transport Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5012 sea and coastal freight water transport covering cargo manifests, vessel records, port berths, voyage scheduling, and seaworthiness compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sea-coastal-freight-transport-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VesselRecord": "entityId",
  "CargoManifest": "entityId",
  "PortBerth": "entityId",
  "VoyageSchedule": "entityId",
  "SeaworthinessConcern": "entityId",
  "MaintenanceContractor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vessel": {
    "objectType": "VesselRecord",
    "primaryKey": "entityId"
  },
  "file-cargo-manifest": {
    "objectType": "CargoManifest",
    "primaryKey": "entityId"
  },
  "schedule-voyage": {
    "objectType": "VoyageSchedule",
    "primaryKey": "entityId"
  },
  "flag-seaworthiness-concern": {
    "objectType": "SeaworthinessConcern",
    "primaryKey": "entityId"
  },
  "resolve-concern": {
    "objectType": "SeaworthinessConcern",
    "primaryKey": "entityId"
  },
  "certify-contractor": {
    "objectType": "MaintenanceContractor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
