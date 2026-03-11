import uri from "mouri";
import { API_BASE, Auth, OwnerID, ownerKind } from "./base.ts";
import { CloudVariable } from "./types/CloudVariable.ts";

export const fetchCloudVar = (
  auth: Auth,
  ownerId: OwnerID,
  path: string,
): Promise<CloudVariable> =>
  fetch(uri`${API_BASE}/${ownerKind(ownerId)}/${ownerId}/vars/${path}`, {
    headers: {
      Authorization: `res ${auth.ownerId}:${auth.token}`,
    },
  })
    .then((res) => res.json());
