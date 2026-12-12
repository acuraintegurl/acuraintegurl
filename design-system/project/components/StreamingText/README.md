# StreamingText

Text that arrives as the model generates it, with an `agent`-coloured caret at the end while streaming. Use `body` (15/24) for streamed responses; the generous leading keeps a fast-growing paragraph readable.

- Remove the caret the moment streaming ends. A blinking caret on finished text looks like a stall.
- Keep the scroll position pinned to the bottom only while the person hasn't scrolled up.
- `aria-busy` is set while streaming so screen readers don't read a half-sentence.
