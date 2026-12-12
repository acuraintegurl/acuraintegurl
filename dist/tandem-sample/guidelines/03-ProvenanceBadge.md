# ProvenanceBadge

Says who made a piece of content: the AI, the person, or both. This is the core idea of Tandem. Once AI output and human work sit side by side, people need to know which is which before they trust, ship or sign it.

| kind | Means | Look |
|---|---|---|
| `generated` | Produced by the AI, untouched | `agent` filled, circle |
| `suggested` | Proposed by the AI, not yet accepted | `agent` outline, circle |
| `edited` | AI output the person changed | `human` filled, diamond |
| `human` | Written by the person | `human` outline, diamond |

Put it next to the content's title or in the message header, never floating over the content. Switch `generated` to `edited` the moment the person changes the text.
