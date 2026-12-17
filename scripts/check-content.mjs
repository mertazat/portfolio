// Doldurulmamış alanları listeler:  npm run check:content
import { readFileSync } from "node:fs";

const file = "src/content/profile.ts";
// Blok yorumları (/* … */) satır numaralarını koruyarak boşalt
const source = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
const hits = [];
source.split("\n").forEach((line, i) => {
  const t = line.trim();
  if (t.startsWith("//") || t.startsWith("*")) return;
  if (/todo\(/.test(t) && !/const todo/.test(t)) hits.push(`${file}:${i + 1}  ${t.slice(0, 110)}`);
  else if (/"\[[^"\]]+\]"/.test(t)) hits.push(`${file}:${i + 1}  ${t.slice(0, 110)}`);
});

if (hits.length === 0) console.log("✓ Tüm alanlar doldurulmuş.");
else console.log(`Doldurulması gereken ${hits.length} satır var:\n\n${hits.join("\n")}`);
