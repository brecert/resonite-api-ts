import { OwnerID, RecordID } from "../base.ts";

export interface Record {
  id: RecordID;
  assetUri?: string;
  version: Version;
  name: string;
  recordType: RecordType;
  ownerName: string;
  tags?: string[];
  path: string;
  isPublic: boolean;
  isForPatrons: boolean;
  isListed: boolean;
  isReadOnly: boolean;
  isDeleted: boolean;
  creationTime?: Date;
  lastModificationTime: Date;
  randomOrder: number;
  visits: number;
  rating: number;
  ownerId: OwnerID;
  thumbnailUri?: string;
}

export interface Version {
  localVersion: number;
  globalVersion: number;
  lastModifyingUserId?: OwnerID;
  lastModifyingMachineId?: string;
}

export type RecordType =
  | "link"
  | "world"
  | "object"
  | "texture"
  | "directory"
  | "audio"
  | string;

