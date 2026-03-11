import uri from "mouri";
import { API_BASE, Auth } from "./base.ts";

export const fetchRecord = (auth: Auth, ownerId: string, recordId: string) =>
  fetch(uri`${API_BASE}/users/${ownerId}/records/${recordId}`, {
    headers: { Authorization: `res ${auth.ownerId}:${auth.token}` },
  });
