import { OwnerID } from "../base.ts";

export interface CloudVariable {
  ownerId: OwnerID,
  path: string,
  value: string,
  timestamp: string
}