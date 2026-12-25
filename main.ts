// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I'm at 1% because your flashlight, maps and 47 open tabs held a rave — plug me in and I'll pretend this never happened.";
const limit = 140;
if (line.length > limit) throw new Error(`line is ${line.length} characters, over the ${limit} limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line.length}/${limit} characters`);
