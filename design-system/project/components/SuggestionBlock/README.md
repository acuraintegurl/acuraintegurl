# SuggestionBlock

An AI change proposed inside a document or form, kept separate from accepted text until a person decides. Use it whenever an agent writes into something a person owns.

- A **dashed agent border** and a soft fill mean "not yours yet". After Accept, the block becomes a solid agent rail with an *AI-generated* badge, so its provenance stays visible.
- **Reason** (optional): one line on why, such as "Shorter, and cites your pricing FAQ".
- **Original** (optional): the text being replaced, struck through above the suggestion, so the change is reviewable without a diff tool.
- **Actions**: Accept (primary), Edit first (optional), Reject (danger). A rejected suggestion collapses to a one-line note.
- While `streaming`, the actions are hidden. Never let people accept half a sentence.
