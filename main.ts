// Last-Line Deduper - make.fun entry
import * as fs from "fs";
const f = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + f, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const last = new Map<string, number>();
lines.forEach((l, i) => last.set(l, i));
const out = lines.filter((l, i) => last.get(l) === i);
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + f.replace(/\.in$/, ".out"), out.join("\n") + "\n");
