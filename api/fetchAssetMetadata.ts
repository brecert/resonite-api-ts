import uri from "mouri";
import { API_BASE } from "./base.ts";

type AssetMetadataResponse = {
    assetHash: string,
    bytes: number,
    free: boolean,
    isUploaded: boolean,
    rowKey: string
    eTag?: string
};

export const fetchUsers = (
  hash: string,
): Promise<AssetMetadataResponse> =>
  fetch(uri`${API_BASE}/assets/${hash}`)
    .then((res) => res.json());
