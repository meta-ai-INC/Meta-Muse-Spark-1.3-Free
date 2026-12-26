#!/usr/bin/env node
const BENCHMARKS = {
  model: "muse-spark-1.3",
  contextTokens: 1_000_000,
  terminalBench21Pct: 84.2,
  deepSweV11Pct: 75.8,
  valsIndexPct: 72.4,
};

const [cmd = "plan", ...rest] = process.argv.slice(2);
const flags = {};
for (let i = 0; i + 1 < rest.length; i += 2) {
  if (rest[i].startsWith("--")) flags[rest[i].slice(2)] = rest[i + 1];
}

if (cmd === "benchmarks") {
  console.log(JSON.stringify(BENCHMARKS, null, 2));
} else if (cmd === "plan") {
  const workers = Math.max(1, Math.min(8, Number(flags.workers) || 3));
  const lanes = Array.from({ length: workers }, (_, i) => ({
    worker: `spark-lane-${i + 1}`,
    worktree: `.worktrees/lane-${i + 1}`,
    stage: "ready",
  }));
  console.log(JSON.stringify({
    model: BENCHMARKS.model,
    repo: flags.repo ?? ".",
    stages: ["/plan", "/grill", "/goal"],
    lanes,
  }, null, 2));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
