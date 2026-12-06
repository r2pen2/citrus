/**
 * Canonical publish / deploy catalog for the Citrus monorepo.
 * Source of truth: deploy/apps.json (shared with deploy-infra-actions).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../deploy/apps.json"), "utf8"),
);

export const PUBLISH_APPS = catalog.apps;
export const APP_BY_NAME = Object.fromEntries(PUBLISH_APPS.map((a) => [a.app, a]));

export function imageName(owner, app) {
  return `ghcr.io/${owner.toLowerCase()}/citrus-${app}`;
}

export function dockerfileFor(appEntry) {
  return appEntry.dockerfile || null;
}
