# Button

Actions a person takes: run, approve, edit, retry. **Primary** (an `ink` fill with `on-ink` text) appears at most once per view, for the thing that view is for: "Run agent", "Approve". **Quiet** is the default: `surface-raised` with a `line-strong` border. **Ghost** has no border, for Cancel and Skip. Destructive actions use ghost plus `td-btn-danger` (`danger` text), because a filled red button reads as an alarm, not a choice.

- Label = verb first, sentence case: "Retry step", not "Retry" or "RETRY".
- Two sizes: `md` (36px) for page actions, `sm` (28px) inside cards.
- Never put the agent colour on a button. `agent` marks what the AI did, not what the person can do.
