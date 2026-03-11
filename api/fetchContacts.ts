import uri from "mouri";
import { API_BASE } from "./base.ts";

export const fetchContacts = (userId: string, token: string) =>
  fetch(uri`${API_BASE}/users/${userId}/contacts`, {
    headers: { Authorization: `res ${userId}:${token}` },
  })
    .then((res) => res.json());
