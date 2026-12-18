/* Midnight Coffee-Vanilla: weighed 30g inspired-by recipe, base-to-top addition. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Midnight Coffee-Vanilla, inspired by Black Opium's public notes. 30.0g, ~35ml at 15%.
Weigh (0.01g scale) into a glass bottle. Carrier: perfumer's alcohol 190-proof, 25.50g.
Base: coffee CO2 0.75g, vanillin 0.55g, ethyl vanillin 0.20g, patchouli oil 0.25g, cedarwood oil 0.35g.
Heart: jasmine absolute 10%/DPG 1.10g, orange blossom absolute 10%/DPG 0.70g.
Top: pear accord 0.40g, pink pepper oil 0.20g. Fragrance 4.50g.
Steps: 1) Half the alcohol in; stir vanillins till dissolved (warm bath 5 min if needed). 2) Coffee, patchouli, cedar; swirl. 3) Jasmine, orange blossom; swirl. 4) Pear, pink pepper last, then rest of alcohol; cap, shake 30s.
Macerate 14 days cool/dark: shake 10s daily week 1, then alternate days. Cloudy? Chill 24h, coffee-filter. Cure 7 more days.
Safety: patch-test 1 drop inside elbow, wait 24h; stop if red/itchy. Never exceed IFRA skin limits. Off eyes/lips/broken skin; never ingest. Flammable: no flames; store capped, cool, from children. Label date+ingredients.`;

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry text must be 1-1000 chars, got ${text.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
