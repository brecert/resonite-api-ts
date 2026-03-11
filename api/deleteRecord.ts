import uri from "mouri";
import { API_BASE, Auth, OwnerID, ownerKind } from "./base.ts";

export const deleteRecord = (
  auth: Auth,
  ownerId: OwnerID,
  recordId: string,
) =>
  fetch(uri`${API_BASE}/${ownerKind(ownerId)}/${ownerId}/records/${recordId}`, {
    method: "DELETE",
    headers: {
      Authorization: `res ${auth.ownerId}:${auth.token}`,
    },
  });
