import uri from "mouri";
import { API_BASE, Auth } from "./base.ts";

interface RecordId {
  recordId: string;
  ownerId: string;
}

interface CreateSubmission {
  // id: string,
  /// GroupId
  ownerId: string;
  targetRecordId: RecordId;

  // submissionTime: Date,
  // submittedById: string,
  // submittedByName: string,
  featured: boolean;
  // featuredByUserId: string,
  // featuredTimestamp?: Date
}

export const createSubmission = (
  auth: Auth,
  submission: CreateSubmission,
) =>
  fetch(uri`${API_BASE}/groups/${submission.ownerId}/submissions/`, {
    method: "PUT",
    headers: {
      Authorization: `res ${auth.ownerId}:${auth.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submission),
  })
