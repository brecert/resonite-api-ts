import uri from "mouri";
import { API_BASE, Auth } from "./base.ts";

type UsersRequest = { userId: string } | { username: string };
type UsersResponse = unknown;

export const fetchUsers = (
  auth: Auth,
  userId: string,
  byUsername?: boolean,
): Promise<UsersResponse> =>
  fetch(uri`${API_BASE}/users/${userId}?${byUsername && { byUsername }}`, {
    headers: { Authorization: `res ${auth.ownerId}:${auth.token}` },
  })
    .then((res) => res.json());
