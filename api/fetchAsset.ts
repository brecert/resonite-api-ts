import uri from "mouri";
import { basename, extname } from "@std/path";
import { ASSET_BASE } from "./base.ts";

export const fetchAsset = (dburi: string) => {
  const url = new URL(dburi);
  const hash = basename(url.pathname, extname(url.pathname));
  return fetch(uri`${ASSET_BASE}/${hash}`)
    .then((res) => res.arrayBuffer());
};
