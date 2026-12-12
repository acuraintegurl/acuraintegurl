# ThinkingIndicator

Shows that the AI is working, and says more the longer it takes. Most products stop at a bare "Thinking…". Tandem escalates in three levels, because waiting with no information is where people lose trust and hit refresh.

| level | Use when the wait is | Shows |
|---|---|---|
| `quiet` | under ~3s | Pulsing `agent` dots + label |
| `narrated` | 3–30s | + the current step in plain words + elapsed time (`mono-small`, so digits don't jitter) |
| `estimated` | over ~30s | A card with progress, a time estimate and **Cancel** |

- Narrate actions, not feelings: "Reading 12 sources", never "Pondering…".
- Offer Cancel whenever a wait can pass 30s.
- Announced politely to screen readers (`role="status"`). Motion stops under `prefers-reduced-motion`.
