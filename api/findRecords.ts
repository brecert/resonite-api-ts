import uri from "mouri";
import { API_BASE } from "./base.ts";

export type OwnerType =
  | "Machine"
  | "User"
  | "Group"
  | "INVALID";

export type SearchSortParameter =
  | "CreationDate"
  | "LastUpdateDate"
  | "FirstPublishTime"
  | "TotalVisits"
  | "Name"
  | "Random";

export type SearchSortDirection =
  | "Ascending"
  | "Descending";

export type RecordType =
  | "link"
  | "world"
  | "object"
  | "texture"
  | "directory"
  | "audio"
  | string;

export type SearchParameters = {
  count?: number;
  offset?: number;
  private?: boolean;
  byOwner?: string;
  ownerType?: OwnerType;
  submittedTo?: string;
  onlyFeatured?: boolean;
  recordType?: RecordType;
  requiredTags?: string[];
  optionalTags?: string[];
  excludedTags?: string[];
  minDate?: string | null;
  maxDate?: string | null;
  sortBy?: SearchSortParameter;
  sortDirection?: SearchSortDirection;
  // isValid: boolean;
};

export interface SearchResults<T> {
  records: T[];
  hasMoreResults: boolean;
}

export const findRecords = <T>(
  search: SearchParameters,
  userId: string,
  token: string,
): Promise<SearchResults<T>> =>
  fetch(uri`${API_BASE}/records/pagedSearch`, {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
      "Authorization": `res ${userId}:${token}`,
    },
    body: JSON.stringify({ count: 100, ...search }),
  })
    .then((res) => res.json());
