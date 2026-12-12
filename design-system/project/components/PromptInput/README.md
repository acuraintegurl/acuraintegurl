# PromptInput

Where the person tells the agent what to do. It follows the pattern people already know from leading AI products: a multi-line field, attachments above it, a tool row below, and a send button that turns into Stop while the agent works.

- **Enter sends, Shift+Enter adds a new line.** Send is disabled while the field is empty.
- Attachments show their type (`PDF`, `CSV`) in mono and can each be removed.
- Mode chips (Web search, Deep research) are toggles, and `agent-soft` marks them as on.
- Pass `busy` while generating: send becomes a stop square (`aria-label="Stop generating"`).
- The border goes from `line-strong` to `ink` on focus. The field is the most important control on the page.
