// https://api.resonite.com/groups/G-Resonite/records?tag=10

import uri from "mouri";
import { API_BASE, Auth, OwnerID, ownerKind } from "./base.ts";

export interface SearchParameters {
  tag?: string;
  path?: string;
}

export const queryRecords = (
  auth: Auth,
  ownerId: OwnerID,
  params: SearchParameters,
) =>
  fetch(uri`${API_BASE}/${ownerKind(ownerId)}/${ownerId}/records?${{ ...params }}`, {
    headers: { Authorization: `res ${auth.ownerId}:${auth.token}` },
  });
