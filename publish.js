const { spawnSync } = require("child_process");
const path = require("path");

const root = __dirname;
const message = process.argv.slice(2).join(" ").trim() || "Publish site updates.";

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: false
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status || 1);
}

function gitOutput(args) {
  const result = spawnSync("git", args, {
    cwd: root,
    encoding: "utf8",
    shell: false
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) {
    process.stderr.write(result.stderr || "");
    process.exit(result.status || 1);
  }
  return (result.stdout || "").trim();
}

console.log("Building site...");
run(process.execPath, [path.join("src", "build.js")]);

console.log("Staging changes...");
run("git", ["add", "-A"]);

const staged = spawnSync("git", ["diff", "--cached", "--quiet"], {
  cwd: root,
  shell: false
});

if (staged.status === 1) {
  console.log("Committing...");
  run("git", ["commit", "-m", message]);
} else if (staged.status !== 0) {
  process.exit(staged.status || 1);
} else {
  console.log("No file changes to commit.");
}

const branch = gitOutput(["rev-parse", "--abbrev-ref", "HEAD"]);
const ahead = gitOutput(["rev-list", "--count", "@{u}..HEAD"]);

if (ahead === "0") {
  console.log("Already up to date with remote.");
  process.exit(0);
}

console.log("Pushing " + branch + "...");
run("git", ["push", "origin", "HEAD"]);
console.log("Done.");
