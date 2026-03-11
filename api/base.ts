export type OwnerID = `G-${string}` | `U-${string}`;
export type RecordID = `R-${string}`;

export type Auth = { ownerId: OwnerID; token: string };

export const API_BASE = "https://api.resonite.com";
export const ASSET_BASE = "https://assets.resonite.com";

export const ownerKind = (ownerId: OwnerID) =>
  ownerId[0] == "G" ? "groups" : "users";
