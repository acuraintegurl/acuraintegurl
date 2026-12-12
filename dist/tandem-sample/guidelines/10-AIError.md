# AIError

When an AI run fails or hits a limit, this says what went wrong in specific terms, keeps what already finished, and offers the next step. Real products often show "An error occurred" and throw away the partial work.

- **Title** says where it stopped: "Stopped at step 3 of 5", not "Error".
- **Reason**: one sentence in plain words, naming the real cause (the file, the limit, the timeout).
- **Kept from this run** lists the completed steps with checks, so the person can see nothing is lost, plus the failed step in `danger`.
- **Actions**: retry from the failed step (never from the beginning) and one alternative.
- `kind="limit"` uses `attention`, not `danger`: hitting a plan limit isn't a failure, so don't make the person feel they broke something.
