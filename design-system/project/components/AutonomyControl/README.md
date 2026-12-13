# AutonomyControl

Lets a person decide how much an agent may do without asking. Trust in an agent grows over time. A visible, reversible setting lets people start cautious and relax as the agent earns it, without abandoning the product.

- **Three levels**, each with a plain-words description of what will and won't happen: *Ask before every action*, *Ask only for risky actions* (default), *Act, then tell me*. The bars on the right give a quick read of how autonomous each level is.
- **Always asks first** (`alwaysAsk`) lists actions that need approval at every level, such as payments, deletion and contacting customers. Show it whenever it isn't empty. It's the promise that makes the higher levels feel safe.
- Put it in agent settings and link to it from ApprovalCard's "Always allow" choice, so people can see and undo what they granted.
- Pair *Act, then tell me* with ActionReceipt, so every unattended action leaves an undoable record.
- Never default a new agent to *Act, then tell me*.
