// npm run setup: installs everything a learner needs, then checks it.
// npm run setup:author: also installs site/ and writes run configurations for your IDE.
// Plain Node with no dependencies, so it works on macOS, Windows and Linux.
//
// Flags: --author, --ide=webstorm|vscode|none (skips the question).
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const author = args.includes("--author");
const ideFlag = args
  .find((a) => a.startsWith("--ide="))
  ?.slice("--ide=".length);

// Run configurations, shared by every IDE. Each runs a script from the root package.json.
const RUNS = [
  { name: "Demo", script: "demo" },
  { name: "Tests", script: "test" },
  { name: "Tests (watch)", script: "test:watch" },
  { name: "Check", script: "check" },
  { name: "Oracle", script: "oracle" },
  { name: "Site", script: "site" },
  { name: "Site build", script: "site:build" },
];

function npm(dir, ...npmArgs) {
  console.log(`\n> npm ${npmArgs.join(" ")}   (in ${dir}/)`);
  // Windows needs a shell to find npm.cmd.
  const r = spawnSync("npm", npmArgs, {
    cwd: join(root, dir),
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (r.status !== 0) {
    console.error(
      `\nSetup stopped: "npm ${npmArgs.join(" ")}" failed in ${dir}/.`,
    );
    process.exit(1);
  }
}

function write(path, text) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
  console.log(`  wrote ${path}`);
}

function webstorm() {
  for (const { name, script } of RUNS) {
    write(
      `.idea/runConfigurations/${name.replace(/\W+/g, "_")}.xml`,
      `<component name="ProjectRunConfigurationManager">
  <configuration default="false" name="${name}" type="js.build_tools.npm">
    <package-json value="$PROJECT_DIR$/package.json" />
    <command value="run" />
    <scripts>
      <script value="${script}" />
    </scripts>
    <node-interpreter value="project" />
    <envs />
    <method v="2" />
  </configuration>
</component>
`,
    );
  }
  console.log(
    "  WebStorm: pick a configuration from the Run dropdown (top right).",
  );
}

function vscode() {
  const tasks = RUNS.map(({ name, script }) => ({
    label: name,
    type: "npm",
    script,
    problemMatcher: [],
  }));
  write(
    ".vscode/tasks.json",
    JSON.stringify({ version: "2.0.0", tasks }, null, 2) + "\n",
  );
  console.log("  VS Code: Terminal > Run Task.");
}

async function askIde() {
  if (ideFlag) return ideFlag;
  if (!process.stdin.isTTY) return "none";
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(
    "\nWhich IDE should get run configurations?\n  1) WebStorm\n  2) VS Code\n  3) None\n> ",
  );
  rl.close();
  return { 1: "webstorm", 2: "vscode" }[answer.trim()] ?? "none";
}

console.log("Physics From Scratch: setting up");

npm("starter", "ci");
if (author) npm("site", "ci");

if (author) {
  const ide = await askIde();
  console.log(`\nRun configurations: ${ide}`);
  if (ide === "webstorm") webstorm();
  else if (ide === "vscode") vscode();
  else if (ide !== "none")
    console.log(
      `  unknown IDE "${ide}", skipped (use webstorm, vscode or none)`,
    );
}

npm("starter", "run", "doctor");

console.log(`
Ready. From the repository root:
  npm run demo   open the demos at http://localhost:5173
  npm test       run the exercise tests${
    author ? "\n  npm run site   the course site at http://localhost:4321" : ""
  }`);
