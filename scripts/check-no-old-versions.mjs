#!/usr/bin/env node
/**
 * Old-version guard. Runs on every `git commit` (through .githooks/commit-msg).
 *
 * It stops a commit that sets a file back to an exact older version of itself,
 * two or more versions back. One version back is an ordinary undo and is allowed.
 * When it stops a commit, nothing is saved and nothing is pushed.
 *
 * Why: on 28 Nov 2026 a forgotten June stash put June copies of six core pages
 * back (3766499), and the same day /clients/pt went back to its June version
 * (07d190d). Neither commit message said so, and the site was wrong for 25 days.
 *
 * Restoring an old version on purpose? Put [restore-ok] in the commit message.
 * To list past commits this would have stopped:
 *   node scripts/check-no-old-versions.mjs --audit
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const OVERRIDE = "[restore-ok]";
const MIN_VERSIONS_BACK = 2;

function git(args) {
  return execFileSync("git", ["-c", "core.quotePath=false", ...args], {
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

/** One `:mode mode old new S<TAB>path` line from `git diff --raw` or `git log --raw`. */
function parseRawLine(line) {
  const tab = line.indexOf("\t");
  if (!line.startsWith(":") || tab < 0) return null;
  const [, , oldBlob, newBlob, status] = line.slice(1, tab).split(" ");
  return { path: line.slice(tab + 1), oldBlob, newBlob, status: status[0] };
}

/** Commits with the files each one changed, in the order git prints them. */
function readLog(args) {
  const out = git(["log", "--raw", "--no-abbrev", "--no-renames", "--date=short", "--format=%x01%h%x09%ad%x09%s", ...args]);
  const commits = [];
  let current = null;
  for (const line of out.split("\n")) {
    if (line.startsWith("\x01")) {
      const [fullHash, date, ...subject] = line.slice(1).split("\t");
      const hash = fullHash.slice(0, 7);
      current = { hash, date, subject: subject.join("\t"), changes: [] };
      commits.push(current);
    } else if (current) {
      const change = parseRawLine(line);
      if (change) current.changes.push(change);
    }
  }
  return commits;
}

/** Add a version to a newest-first list, skipping repeats of the same content. */
function addVersion(list, version, newestFirstInput) {
  const blob = version.status === "D" ? null : version.newBlob;
  const entry = { blob, hash: version.hash, date: version.date };
  if (newestFirstInput) {
    if (list.length && list[list.length - 1].blob === blob) list[list.length - 1] = entry;
    else list.push(entry);
  } else if (!list.length || list[0].blob !== blob) {
    list.unshift(entry);
  }
}

/** How many versions back this content last existed. 0 means never (or it is the current version). */
function versionsBack(list, blob) {
  for (let i = 1; i < list.length; i++) if (list[i].blob === blob) return i;
  return 0;
}

function hookMode(messageFile) {
  let message = "";
  try {
    message = readFileSync(messageFile, "utf8").split("\n").filter((l) => !l.startsWith("#")).join("\n");
  } catch { /* no message file: carry on without the override */ }

  try { git(["rev-parse", "--verify", "-q", "HEAD"]); } catch { return 0; } // first commit in a repo

  const staged = git(["diff", "--cached", "--raw", "--no-abbrev", "--no-renames"])
    .split("\n").map(parseRawLine)
    .filter((c) => c && c.status === "M" && c.oldBlob !== c.newBlob);
  if (!staged.length) return 0;

  const history = new Map();
  for (const commit of readLog(["HEAD", "--", ...staged.map((c) => c.path)])) {
    for (const change of commit.changes) {
      if (!history.has(change.path)) history.set(change.path, []);
      addVersion(history.get(change.path), { ...change, hash: commit.hash, date: commit.date }, true);
    }
  }

  const problems = [];
  for (const change of staged) {
    const list = history.get(change.path) || [];
    const back = versionsBack(list, change.newBlob);
    if (back >= MIN_VERSIONS_BACK) problems.push({ path: change.path, back, from: list[back] });
  }
  if (!problems.length) return 0;

  const lines = problems.map((p) => `  - ${p.path}\n      would go back to its version from ${p.from.date} (${p.back} versions ago, commit ${p.from.hash})`);

  if (message.toLowerCase().includes(OVERRIDE)) {
    console.error(`\nOld-version guard: allowed because the message contains ${OVERRIDE}. Files going back to an old version:\n`);
    console.error(lines.join("\n") + "\n");
    return 0;
  }

  console.error("\nCOMMIT STOPPED: this would put old versions of files back.\n");
  console.error(lines.join("\n"));
  console.error("\nNothing was saved and nothing was pushed. Your files have not been changed by this check.");
  console.error("An old copy, an old chat's commands or a git stash has probably replaced the current files.");
  console.error("Before anything else, compare these files with GitHub main and tell Claude what this message says.");
  console.error(`Restoring an old version on purpose? Add ${OVERRIDE} to the commit message and commit again.\n`);
  return 1;
}

function auditMode() {
  const history = new Map();
  let found = 0;
  for (const commit of readLog(["--reverse", "HEAD"])) {
    const hits = [];
    for (const change of commit.changes) {
      if (change.status !== "M" || change.oldBlob === change.newBlob) continue;
      const back = versionsBack(history.get(change.path) || [], change.newBlob);
      if (back >= MIN_VERSIONS_BACK) hits.push(`${change.path} (${back} versions back)`);
    }
    for (const change of commit.changes) {
      if (!history.has(change.path)) history.set(change.path, []);
      addVersion(history.get(change.path), { ...change, hash: commit.hash, date: commit.date }, false);
    }
    if (hits.length) {
      found++;
      const marked = commit.subject.toLowerCase().includes(OVERRIDE) ? " [marked as a deliberate restore]" : "";
      console.log(`${commit.hash} ${commit.date} ${commit.subject}${marked}`);
      for (const hit of hits) console.log(`    ${hit}`);
    }
  }
  console.log(`\n${found} past commit(s) set a file back ${MIN_VERSIONS_BACK} or more versions.`);
  return 0;
}

let exitCode = 0;
try {
  exitCode = process.argv[2] === "--audit" ? auditMode() : hookMode(process.argv[2]);
} catch (error) {
  // A broken guard must not block every commit. Say so loudly and let the commit through.
  console.error(`\nWARNING: the old-version guard could not run, so this commit was NOT checked.\n  ${String(error.message || error).split("\n")[0]}\n`);
}
process.exit(exitCode);
