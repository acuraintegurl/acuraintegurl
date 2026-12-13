# Tandem: free sample

Thanks for downloading. This is a working slice of Tandem, the AI-first design system.

## What's inside

- `demo.html`: open it in a browser to see all 11 components live, in light and dark.
- `tokens.css`: the colour, type, spacing and radius tokens as CSS custom properties.
- `tandem.css` + `tandem.js`: the components (React 18, exposed on `window.Tandem`).
- `guidelines/`: principles, foundations and usage rules for each component.

Components: Button, Badge, ProvenanceBadge, ThinkingIndicator, AgentRun, ToolCall, Citation, SourceList, ApprovalCard, AIError, ActionReceipt.

## Use it in a page

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="tandem.css">
<script src="vendor/react.production.min.js"></script>
<script src="vendor/react-dom.production.min.js"></script>
<script src="tandem.js"></script>
<div id="app"></div>
<script>
  var T = window.Tandem, h = React.createElement;
  ReactDOM.createRoot(document.getElementById('app')).render(
    h(T.ThinkingIndicator, { level: 'narrated', label: 'Searching', step: 'Reading 12 sources', live: true })
  );
</script>
```

To match your brand, override the tokens (`--agent`, `--human`, `--ink`, `--surface`…) after `tokens.css`.

## The full kit

The full kit adds PromptInput, ModelPicker, ChoicePrompt, Message, StreamingText, FeedbackBar, FollowUps and UsageMeter, plus the Figma library, a Tailwind version and example screens.

## Licence

Free for personal and commercial projects. Don't resell or redistribute the sample itself. React is MIT-licensed (see `vendor/`).
