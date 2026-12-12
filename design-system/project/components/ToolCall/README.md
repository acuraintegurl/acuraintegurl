# ToolCall

One action the agent took with a tool: the tool, its main argument, status and duration, with the raw output a click away. Monospace (`mono`) marks it as verbatim machine text, so nobody mistakes it for the agent's prose.

- Collapsed by default. People who want to verify can expand it, and everyone else isn't drowned in JSON.
- Show the single most meaningful argument (the query, the file), not the whole payload.
- Failed calls show the tool's own error message in the output, not a generic "Something went wrong".
