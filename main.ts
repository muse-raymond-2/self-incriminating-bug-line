const fs = require("node:fs");

const line = "URGENT: The Do Not Press button crashes the app — verified fourteen times today, testing once more now";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
