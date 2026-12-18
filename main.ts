// ExcuseSmith: a one-line App Store listing for a late-excuse app.
import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
import { join as joinPath } from "node:path";

const storeName = "ExcuseSmith";
const opening = "turns one panicked tap";
const benefit = "into a boss-ready excuse";
const disasters = ["traffic", "trains", "toddlers", "or a dead alarm"];
const disasterMenu = disasters.join(", ");
const userFlow = "pick your disaster, copy it, send it";
const invitation = "download free";
const listing = `${storeName} ${opening} ${benefit} for ${disasterMenu}: ${userFlow}, ${invitation}.`;
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const entryPath = joinPath(outputDir, "entry.txt");
makeDir(outputDir, { recursive: true });
writeText(entryPath, `${listing}\n`, "utf8");
process.stdout.write(`${listing}\n`);
process.stdout.write(`${listing.length} characters\n`);
