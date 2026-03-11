export const hexEncode = (buf: Uint8Array) =>
  Array.from(buf, (a) => a.toString(16).padStart(2, "0")).join("");

export const randomU8Array = (size: number) =>
  crypto.getRandomValues(new Uint8Array(size));

export const randomHash = (kind: AlgorithmIdentifier, randSize: number = 32) =>
  crypto.subtle.digest(kind, randomU8Array(randSize))
    .then((buf) => hexEncode(new Uint8Array(buf)));

//

export const writeJSONFile = (path: string | URL, value: object) =>
  Deno.writeTextFile(path, JSON.stringify(value, null, 4));

export const readJSONFile = (path: string | URL) =>
  Deno.readTextFile(path).then((text) => JSON.parse(text));
