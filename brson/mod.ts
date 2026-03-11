import * as brotli from "brotli";
import * as bson from "bson";

export function unpack(input: Uint8Array) {
  return bson.deserialize(brotli.decompress(input.slice(9)));
}

export function pack(input: bson.Document) {
  return brotli.compress(bson.serialize(input));
}
