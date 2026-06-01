#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const required = [
  "SKILL.md",
  path.join("agents", "openai.yaml"),
  path.join("references", "workflow.md"),
  path.join("references", "source-adapters.md"),
  path.join("references", "scoring.md"),
  path.join("references", "script-standards.md"),
  path.join("references", "output-spec.md"),
  path.join("references", "safety.md"),
];

const missing = required.filter((entry) => !fs.existsSync(path.join(root, entry)));

if (missing.length) {
  console.error("Missing required files:");
  for (const entry of missing) {
    console.error(`- ${entry}`);
  }
  process.exit(1);
}

console.log("Skill structure looks valid.");
