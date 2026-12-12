# UsageMeter

Shows how much of a metered allowance (credits, runs, tokens) is used and when it resets. The fill is `ink`, turns `attention` at 80% with "Running low", and turns `danger` at 100%.

- Always show when it resets. A limit without a reset time feels permanent.
- Warn at 80%, before people are blocked. Offer the upgrade action only from then on.
- Use the product's own unit ("runs", "credits"), never "tokens" unless the audience is developers.
