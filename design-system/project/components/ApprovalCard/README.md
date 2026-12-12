# ApprovalCard

The agent pauses and asks before an action that affects other people, costs money or can't be undone. This is where people decide whether they trust an agent, so the card shows exactly what will happen, not a summary of the intent.

- **Header** in `attention`: "Needs your approval" plus a risk badge (Low impact / Changes data / Irreversible).
- **Title** is the action as a question, with the real numbers: "Send the follow-up email to 14 attendees?"
- **Preview well** shows the tool, the target and the literal payload in `mono`.
- **Actions**: Deny (ghost, `danger`), Edit (quiet), Approve (primary). "Always allow in this chat" is off by default and is never offered for `high` risk in production.
- Once a decision is made, the card collapses to a one-line record of it. It stays in the transcript as the audit trail.
