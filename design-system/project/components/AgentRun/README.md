# AgentRun

A multi-step task the agent is carrying out: the plan, where it is in it, what each step used, and a way to stop. Use it wherever an agent runs for more than a few seconds or calls tools.

- **Header**: a status icon, the task title (what the person asked for, not what the agent calls it), "Step 3 of 5 · 1:14" and **Stop** while running.
- **Segment bar**: one segment per step, so how far along it is reads at a glance without the list open.
- **Steps**: done = check in `ink-muted`, active = spinner on an `agent-soft` row, waiting = pause icon on an `attention-soft` row, failed = `danger` x, pending = hollow ring. Status is also given as screen-reader text, so it isn't conveyed by icon alone.
- Nest a `ToolCall` under the step that made it. Raw tool output stays collapsed by default.
- When a step needs the person, set it to `waiting` and put an `ApprovalCard` or `ChoicePrompt` directly after the run.
