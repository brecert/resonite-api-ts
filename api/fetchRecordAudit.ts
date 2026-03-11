import uri from "mouri";
import { API_BASE, Auth, OwnerID } from "./base.ts";

export interface Entry {
  ownerId: OwnerID;
  timestamp: Date;
  recordId: string;
  operation: Operation;
  modifyingTime: Date;
  modifyingUserId: OwnerID;
  modifyingSource: string;
  originalAssetUrl?: string;
  originalName: string;
  originalGlobalVersion: number;
  originalLocalVersion: number;
  originalModifyingMachineId: string;
  originalModifyingUserId: OwnerID;
  partitionKey: string;
  rowKey: string;
  eTag: string;
  originalPath?: string;
}

export type Operation = "Update" | "Delete";

export const fetchRecordAudit = ({ ownerId, token }: Auth): Promise<Entry[]> =>
  fetch(uri`${API_BASE}/users/${ownerId}/recordaudit`, {
    headers: { Authorization: `res ${ownerId}:${token}` },
  })
    .then((res) => res.json());
