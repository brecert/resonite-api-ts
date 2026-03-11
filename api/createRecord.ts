import type { Record } from './types/Record.ts'
import uri from "mouri";
import { API_BASE, Auth, OwnerID, ownerKind, RecordID } from "./base.ts";

// export type RecordType =
//   | "link"
//   | "world"
//   | "object"
//   | "texture"
//   | "directory"
//   | "audio"
//   | string;

// interface RecordVersion {
//   globalVersion: number;
//   localVersion: number;
//   // lastModifyingUserId: string;
//   // lastModifyingMachineId: string;
// }

// interface Record {
//   /** recordid */
//   id: string;
//   ownerId: string;
//   // assetUri: string;
//   version: RecordVersion;
//   creationTime: Date;
//   name: string;
//   // description?: string;
//   recordType: RecordType;
//   // ownerName: string;
//   // tags: string[];
//   path: string;
//   // thumbnailUri: string;
//   isPublic: boolean;
//   isForPatrons: boolean;
//   // isListed: boolean;
//   // isReadOnly: boolean;
//   lastModificationTime: Date;
//   // rootRecordId?: RecordId;
// }

// interface LinkRecord extends Record {
//   assetUri: string;
// }

// export const createDirectory = (
//   auth: Auth,
//   ownerId: OwnerID,
//   recordId: RecordID,
//   rootPath: string,
//   name: string,
// ) => {
//   const record: Record = {
//     ownerId,
//     id: recordId,
//     recordType: "directory",
//     name,
//     path: rootPath,
//     isPublic: true,
//     isForPatrons: false,
//     creationTime: new Date(),
//     lastModificationTime: new Date(),
//     version: {
//       localVersion: 0,
//       globalVersion: 1,
//     },
//   };

//   const param = { ensureFolder: true };
//   const input = uri`${API_BASE}/${
//     ownerKind(ownerId)
//   }/${ownerId}/records/${recordId}?${param}`;
//   console.log(input);

//   return fetch(
//     input,
//     {
//       method: "PUT",
//       headers: {
//         Authorization: `res ${auth.ownerId}:${auth.token}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(record),
//     },
//   );
// };

// export const createLink = (
//   auth: Auth,
//   ownerId: OwnerID,
//   recordId: RecordID,
//   path: string,
//   name: string,
//   toAssetUri: string,
// ) => {
//   const record: LinkRecord = {
//     ownerId,
//     id: recordId,
//     recordType: "link",
//     name,
//     path,
//     isPublic: true,
//     isForPatrons: false,
//     creationTime: new Date(),
//     lastModificationTime: new Date(),
//     assetUri: toAssetUri,
//     version: {
//       localVersion: 5,
//       globalVersion: 12223,
//     },
//   };

//   const input = uri`${API_BASE}/${
//     ownerKind(ownerId)
//   }/${ownerId}/records/${recordId}`;

//   return fetch(
//     input,
//     {
//       method: "PUT",
//       headers: {
//         Authorization: `res ${auth.ownerId}:${auth.token}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(record),
//     },
//   );
// };

export const updateRecord = (
  auth: Auth,
  ownerId: OwnerID,
  old: Record,
  updates: Partial<Record>,
) => {
  const record: Record = {
    ...old,
    creationTime: new Date(),
    lastModificationTime: new Date(),
    ...updates,
    version: {
      localVersion: old.version.localVersion + 1,
      globalVersion: old.version.localVersion + 1,
      ...(updates.version ?? {}),
    },
  };

  const input = uri`${API_BASE}/${ownerKind(ownerId)}/${ownerId}/records/${old.id}`;

  return fetch(
    input,
    {
      method: "PUT",
      headers: {
        Authorization: `res ${auth.ownerId}:${auth.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(record),
    },
  );
};
