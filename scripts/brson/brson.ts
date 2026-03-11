import { readJSONFile, writeJSONFile } from "../utils.ts";
import * as brson from "brson";

const pack = (inputPath: string, outputPath: string) =>
  readJSONFile(inputPath)
    .then((json) => brson.pack(json))
    .then((data) => Deno.writeFile(outputPath, data));

const unpack = (inputPath: string, outputPath: string) =>
  Deno.readFile(inputPath)
    .then((data) => brson.unpack(data))
    .then((json) => writeJSONFile(outputPath, json));

const [inputPath, outputPath] = Deno.args;

inputPath.endsWith(".json")
  ? await pack(inputPath, outputPath)
  : await unpack(inputPath, outputPath);
