# ActionReceipt

The record an agent leaves after it acts on its own. It confirms what changed and, where possible, offers a short window to undo. It replaces the approval step for low-risk actions without taking control away from the person.

- **Title** states the result with real numbers: "Moved 38 CRM accounts from Priya to Jonas", not "Task complete".
- **Undo** shows the seconds left and a thin timer line along the bottom edge. When the window closes, the meta line says "Can no longer be undone", so nobody discovers it by clicking.
- After an undo, the receipt changes to an *Undone* state and stays in the log.
- **View** opens the details: the run, the diff or the affected records.
- Pass no `onUndo` for actions that can't be reversed. Better still, require approval for those (see AutonomyControl's `alwaysAsk`).
- Use `undoSeconds` long enough to read the title and decide: 10 seconds minimum, 30 for bulk changes.
