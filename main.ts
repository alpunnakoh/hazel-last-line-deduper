// Last-occurrence line deduper: scan the lines backwards with a Set,
// so the first time a line is met from the end is its last occurrence
// in the file, and only that copy is kept. latin1 maps bytes 0-255
// one-to-one, so lines round-trip byte-exactly whatever they hold.
const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + name, "latin1").split("\n");
const seen = new Set();
let out = "", chunk = "", count = 0;
for (let i = lines.length - 2; i >= 0; i--) {
  const line = lines[i], size = seen.size;
  seen.add(line);
  if (seen.size !== size) {
    // Kept lines are found in reverse order, so each is prepended;
    // flushing the chunk into out every 4096 lines keeps that
    // prepending from turning quadratic on large inputs.
    chunk = line + "\n" + chunk;
    if (++count === 4096) { out = chunk + out; chunk = ""; count = 0; }
  }
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), chunk + out, "latin1");
