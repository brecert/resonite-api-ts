import uri from "mouri";
import { API_BASE, Auth } from "./base.ts";

export const deleteSubmission = (
  auth: Auth,
  ownerId: string,
  submissionId: string,
) =>
  fetch(uri`${API_BASE}/groups/${ownerId}/submissions/${submissionId}`, {
    method: "DELETE",
    headers: {
      Authorization: `res ${auth.ownerId}:${auth.token}`,
    },
  });
