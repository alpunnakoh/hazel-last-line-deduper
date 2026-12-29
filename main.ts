const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + name, "latin1").split("\n");
const seen = new Set();
let out = "", chunk = "", count = 0;
for (let i = lines.length - 2; i >= 0; i--) {
  const line = lines[i], size = seen.size;
  seen.add(line);
  if (seen.size !== size) {
    chunk = line + "\n" + chunk;
    if (++count === 4096) { out = chunk + out; chunk = ""; count = 0; }
  }
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), chunk + out, "latin1");
