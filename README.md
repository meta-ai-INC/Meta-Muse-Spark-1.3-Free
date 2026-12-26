# Meta-Muse-Spark-1.3-Free v1.3.1 — Multi-Agent Coding Workspace

**Meta-Muse-Spark-1.3-Free** (`v1.3.1`) pairs a **1M-token context window** and `84.2%` Terminal-Bench 2.1 standing with crash-safe event logs and isolated Git worktrees for parallel sub-agents.

<img width="1672" height="941" alt="images1" src="https://github.com/user-attachments/assets/6960fe7b-9acc-47e3-89cd-121546f8bb4e" />

## One-Million-Token Context and Git Worktree Sub-Agents

Plan changes with `/plan`, challenge edge cases with `/grill`, and drive long repo-scale runs cleanly inside isolated Git worktrees via `/goal`.

- **Faster Sub-Agent Spawn**: Reduced memory overhead on long multi-hour terminal sessions.
- **Crash-Safe Event Log**: Resumes paused multi-step workflows deterministically after restarts.
- **Structured Exports**: Export run transcripts and benchmarks to JSON or Markdown.

<img width="1736" height="906" alt="images2" src="https://github.com/user-attachments/assets/e69b6f53-aad9-4dbc-ab7c-3c9a4973d8e4" />
<img width="800" height="800" alt="images3" src="https://github.com/user-attachments/assets/908152d0-e4b3-4e97-954b-ff711536d3a4" />
<img width="1672" height="941" alt="images4" src="https://github.com/user-attachments/assets/5d4a1418-7010-40ec-8cd1-afb12fb4b888" />


## JavaScript ESM Plan, Grill and Goal Runner CLI

Run the zero-dependency Node.js 20+ CLI (`files/src/museCli.mjs`) to generate isolated worktree session manifests and stage checklists.

<img width="742" height="413" alt="images5" src="https://github.com/user-attachments/assets/7cbf0eb2-2544-438b-8f02-4ed1d4edf05f" />
<img width="780" height="470" alt="images6" src="https://github.com/user-attachments/assets/f04504bc-65bc-415b-b0d9-d33217bf7e06" />
<img width="783" height="391" alt="images7" src="https://github.com/user-attachments/assets/e8e9344a-78f5-42b3-9305-5af60511110b" />

### CLI Usage

```bash
node src/museCli.mjs plan --repo ./app --workers 3
node src/museCli.mjs benchmarks
```

<img width="310" height="163" alt="images9" src="https://github.com/user-attachments/assets/538c2cf3-293d-46d7-9927-8a14e553dae9" />
