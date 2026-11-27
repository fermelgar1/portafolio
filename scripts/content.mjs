/**
 * Valida `content/{locale}.json` contra el esquema zod y genera `content/schema.json`
 * (JSON Schema que consume el CMS para construir formularios). Corre en `prebuild`.
 *
 *   npm run content
 */
import { readFileSync, writeFileSync } from "node:fs";
import { z } from "zod";
import { siteContentSchema } from "../src/content/schema.ts";

const root = new URL("../", import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, root), "utf8"));
const cms = read("cms.config.json");

let failed = false;
for (const collection of cms.collections) {
  for (const locale of cms.locales) {
    const path = collection.path.replace("{locale}", locale);
    const result = siteContentSchema.safeParse(read(path));
    if (result.success) console.log(`✓ ${path}`);
    else {
      failed = true;
      console.error(`✗ ${path}\n${z.prettifyError(result.error)}`);
    }
  }
}
if (failed) process.exit(1);

const schema = z.toJSONSchema(siteContentSchema, { target: "draft-2020-12" });
writeFileSync(new URL("content/schema.json", root), JSON.stringify(schema, null, 2) + "\n");
console.log("✓ content/schema.json");
