import uri from "mouri";
import { API_BASE } from "./base.ts";

export const fetchSessions = (userId: string, token: string) =>
  fetch(uri`${API_BASE}/sessions`, {
    headers: { Authorization: `res ${userId}:${token}` },
  })
    .then((res) => res.json());
