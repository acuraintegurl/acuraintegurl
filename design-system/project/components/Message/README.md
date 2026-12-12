# Message

One turn in a conversation. The person's turns sit right-aligned in a `surface-sunken` bubble. The assistant's turns are full-width with no bubble, headed by the agent avatar (an `agent` disc), its name, the time and a `ProvenanceBadge`.

- Assistant messages stay unboxed because they are long and often hold tables, code and citations. A bubble would cramp them.
- The footer slot holds `FeedbackBar`, `FollowUps` or a short disclaimer in `ink-muted` 12px. Write a specific disclaimer ("Prices change often") rather than a generic "AI can make mistakes".
