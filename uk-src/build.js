const fs = require("fs");
const path = require("path");
const { emit } = require("./emit");

const dir = path.join(__dirname, "pages");
for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".js")) continue;
  const mod = require(path.join(dir, file));
  const pages = Array.isArray(mod) ? mod : [mod];
  for (const page of pages) emit(page);
}
