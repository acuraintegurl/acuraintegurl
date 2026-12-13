# Figma build guide: Tandem

How to build the Tandem Figma library so it matches the code exactly. Every measurement here comes from `design-system/project/components/bundle.css`. If the two ever disagree, the code is right; fix the guide.

**Order of work:** set up the file → import variables → text and effect styles → icons → the 11 free-sample components → the other 12 → example screens → publish.

**Rough time at 5–8 hrs a week:** setup and foundations 1 weekend · free sample 2–3 weekends · remaining 12 components 3–4 weekends · screens and publishing 1 weekend.

**Fast start:** `design-system/figma/sheet.html` renders every component in its main states, light and dark, as 106 labelled frames (`Button / Primary`, `ApprovalCard / High`, …). Open it locally, import it with the html.to.design plugin, then use the imported layers as tracing references: rebuild each one with auto layout and variables using the specs below, and check your component against the frame beside it. The sheet uses the live components, so it can't drift from the code. Don't publish the imported layers themselves: they have no auto layout or variables.

---

## 1. File setup

Create one file, **Tandem**, with these pages, in this order:

| Page | Contents |
|---|---|
| `Cover` | The cover from the design system artifact, at 1920×960 (used as the file thumbnail and Community cover) |
| `Read me` | Principles, voice, how to use variables and modes (copy from `design-system/project/README.md`) |
| `Foundations` | Colour swatches in both modes, type scale, spacing, radius, the shadow, icons |
| `Basics` | Button, Badge, Icon |
| `Trust` | ProvenanceBadge, ProvenanceMeter, SuggestionBlock, MemoryNotice, Citation, SourceList |
| `Agent activity` | ThinkingIndicator, StreamingText, AgentRun, ToolCall |
| `Input` | PromptInput, ModelPicker |
| `Human in the loop` | ApprovalCard, ChoicePrompt |
| `Control` | AutonomyControl, ActionReceipt |
| `Conversation` | Message, FeedbackBar, FollowUps |
| `States` | AIError, UsageMeter |
| `Examples` | Full screens: `examples/agent-workspace.html`, `draft-review.html`, `agent-inbox.html`, `ai-sdk-chat.html` |
| `Changelog` | One line per published version |

The page groups match the component groups in the design system, so the docs, code and Figma all read the same way.

**Naming rules**
- Component names match the code exactly: `AgentRun`, not "Agent run card". Subcomponents use a slash: `AgentRun/Step`, `Citation/SourceCard`.
- Property names match the code's props, in Title Case: code `variant="primary"` → Figma `Variant=Primary`. This makes handover and any future Code Connect mapping trivial.
- Prefix private building blocks with `.` (for example `.Focus ring`) so they don't show in the assets panel.
- Paste each component's first README sentence into its Figma description.

---

## 2. Variables (import, don't hand-type)

Ready-made token files are in `design-system/figma/`. They're generated from the design system's tokens by `node scripts/build-figma-tokens.js`:

| File | Becomes |
|---|---|
| `color.light.tokens.json` + `color.dark.tokens.json` | Collection **Color**, two modes: **Light** and **Dark** (19 variables). Plus the `shadow-pop` values per mode |
| `global.tokens.json` | Collections **Space** (7) and **Radius** (4), the two font families and 8 typography styles |

They use the W3C design-token format (`$value`, `$type`). Import them with Figma's variable import if your plan offers it, or with a token plugin that reads this format (Tokens Studio for Figma is a common one). Map the two colour files to one collection with two modes. **Check the result against the tables below. Importers differ, and a token that lands as a raw hex value defeats the point.**

### Colour variables and scopes

Set each variable's scope so it only appears where it belongs. That stops anyone using `agent` as a button fill.

| Variable | Light | Dark | Scope |
|---|---|---|---|
| `surface` | #f7f6f2 | #151513 | Frame fill |
| `surface-raised` | #ffffff | #1f1f1c | Frame fill |
| `surface-sunken` | #efede6 | #0e0e0d | Frame fill |
| `line` | #e2dfd6 | #2f2e2a | Stroke |
| `line-strong` | #8f8a7e | #77736a | Stroke |
| `ink` | #1b1a17 | #f2f0ea | Text fill, Shape fill, Frame fill (primary button), Stroke |
| `ink-muted` | #5f5c54 | #a8a499 | Text fill, Shape fill (icons, segments) |
| `ink-subtle` | #8a867b | #77736a | Text fill (placeholders only), Stroke (pending ring) |
| `on-ink` | #f7f6f2 | #151513 | Text fill, Shape fill |
| `agent` | #2f6b5a | #6fbfa5 | Text fill, Shape fill, Frame fill (markers, progress) |
| `agent-soft` | #e3efe9 | #1a2c26 | Frame fill |
| `on-agent` | #ffffff | #0d1a16 | Text fill, Shape fill |
| `human` | #b4441a | #f2905f | Text fill, Shape fill |
| `human-soft` | #f8e6dc | #3a2118 | Frame fill |
| `attention` | #8a5a00 | #f0b44c | Text fill, Shape fill, Frame fill (meter fill) |
| `attention-soft` | #fbefd5 | #33270f | Frame fill |
| `danger` | #b42318 | #f97066 | Text fill, Shape fill, Frame fill (meter fill) |
| `danger-soft` | #fdeceb | #3a1614 | Frame fill |
| `focus` | #2456d6 | #7aa2ff | Stroke |

### Number variables

Bind these to padding, gap and corner radius. Never type a raw number for any of them.

| Space | px | | Radius | px |
|---|---|---|---|---|
| `space-1` | 4 | | `radius-sm` | 6 |
| `space-2` | 8 | | `radius-md` | 10 |
| `space-3` | 12 | | `radius-lg` | 16 |
| `space-4` | 16 | | `radius-pill` | 999 |
| `space-5` | 24 | | | |
| `space-6` | 32 | | | |
| `space-7` | 48 | | | |

A few sizes in the components are deliberately off the spacing scale: 2, 3 and 6px (badge padding, segment gaps, tool-row padding). Type those directly. They're listed in each spec below.

### Text styles

Install **Geist** and **Geist Mono** from Google Fonts first.

| Style | Family | Size/line | Weight | Tracking |
|---|---|---|---|---|
| `Display/display` | Geist | 40/44 | 600 | −2% |
| `Display/title` | Geist | 22/28 | 600 | −1% |
| `Text/heading` | Geist | 16/24 | 600 | 0 |
| `Text/body` | Geist | 15/24 | 400 | 0 |
| `Text/small` | Geist | 13/20 | 400 | 0 |
| `Text/label` | Geist | 12/16 | 500 | 1% |
| `Machine/mono` | Geist Mono | 13/20 | 400 | 0 |
| `Machine/mono-small` | Geist Mono | 12/16 | 400 | 0 |

Components also use a few in-between sizes that aren't styles in code: 14/20 regular and medium (button and step labels), 15/22 semibold (card titles) and 11/16 mono medium (citation markers). Create them as **component-level** styles under `Component/…` (for example `Component/button`, `Component/card-title`, `Component/step-label`, `Component/cite`) so they're still never typed by hand.

### Effect style

`shadow-pop`: two drop shadows, bound to colour variables per mode (Light: 0 1 2 at 6% ink, 0 8 24 at 8% ink; Dark: 0 1 2 at 50% black, 0 8 24 at 50% black). Use it **only** on things that float: menus, the source card. Cards at rest use a `line` stroke instead.

### Focus ring

Build one private component, `.Focus ring`: a frame with no fill and a 2px `focus` stroke (outside), with a corner radius 2px larger than the thing it surrounds, placed 2px outside it with absolute positioning. Add a **Focus** boolean on every interactive component that shows it. In code the ring is `outline: 2px solid var(--focus); outline-offset: 2px`.

---

## 3. Icons

19 icons, drawn on a **24×24** grid with a **1.75px** stroke, round caps and joins, no fill. The exact paths are in `bundle.js` (the `PATHS` object). Paste each path into an SVG and import it, so the icons match the code exactly.

`check` `x` `chevron` `down` `up` `plus` `clip` `mic` `alert` `copy` `retry` `thumb` `arrow` `clock` `globe` `pause` `undo` `bookmark` `shield`

- One component per icon: `Icon/check` and so on. Bind the stroke to a colour variable; default to `ink`.
- Components use them at **16px** (12, 14 and 18 in a few places). Set constraints to **Scale** so the stroke scales with the icon. At 16px it renders at about 1.17px, which is correct.
- `thumb` is used flipped (rotated 180°) for "Bad response". Don't draw a separate icon.
- No sparkle icon. Tandem marks the AI with the `agent` colour and disc avatar instead (see the README).

---

## 4. Components

Build in this order. Later components nest earlier ones, The first ten are the free sample, plus ActionReceipt (20), which is in the sample so people see the trust layer. Build it straight after AIError.

**Free sample:** 1 Button · 2 Badge · 3 ProvenanceBadge · 4 ToolCall · 5 ThinkingIndicator · 6 AgentRun · 7 Citation · 8 SourceList · 9 ApprovalCard · 10 AIError · 20 ActionReceipt
**Full kit:** 11 StreamingText · 12 ModelPicker · 13 PromptInput · 14 ChoicePrompt · 15 Message · 16 FeedbackBar · 17 FollowUps · 18 UsageMeter
**Trust layer:** 19 AutonomyControl · 20 ActionReceipt (free sample) · 21 ProvenanceMeter · 22 SuggestionBlock · 23 MemoryNotice

Notation: *padding* is vertical/horizontal. "Hug" and "Fill" are auto-layout sizing. Colours are variable names.

### 1. Button

| Property | Values |
|---|---|
| Variant | Primary, Quiet (default), Ghost, Danger |
| Size | md, sm |
| State | Default, Hover, Disabled |
| Focus | boolean |
| Has icon | boolean + **Icon** instance swap (16px) |
| Label | text |

- Horizontal auto layout, hug width, gap `space-2`, centred.
- **md:** height 36, padding 0/`space-3`, radius `radius-md`, label 14/20 medium.
- **sm:** height 28, padding 0/`space-2`, radius `radius-sm`, label 13/20 medium.
- **Quiet:** fill `surface-raised`, 1px `line-strong` stroke, text `ink`. Hover: fill `surface-sunken`.
- **Primary:** fill `ink`, stroke `ink`, text `on-ink`. Hover: layer opacity 88%.
- **Ghost:** no fill, no stroke (keep a transparent 1px stroke so the size doesn't change).
- **Danger:** Ghost with text `danger`. There's no filled red button.
- **Disabled:** layer opacity 45%.

### 2. Badge

| Property | Values |
|---|---|
| Tone | Neutral, Agent, Human, Attention, Danger |
| Outline | boolean |
| Mark | None, Agent, Human |
| Label | text |

- Horizontal, hug, padding **2**/`space-2`, gap `space-1`, radius `radius-sm`, label style `Text/label`.
- Neutral: fill `surface-sunken`, text `ink-muted`. Each tone: fill `<tone>-soft`, text `<tone>`.
- **Outline:** no fill, a 1px inside stroke in the text colour.
- **Agent mark:** 7×7 circle. **Human mark:** a 6×6 square rotated 45°, with 1px either side. Both filled with the text colour. The different shapes are the point (see Principles), so never swap them for two circles.

### 3. ProvenanceBadge

A Badge with its properties fixed per kind. Build it as a component with one variant property, and the right Badge configuration inside each.

| Kind | Tone | Mark | Outline | Label |
|---|---|---|---|---|
| Generated | Agent | Agent | no | AI-generated |
| Suggested | Agent | Agent | yes | AI-suggested |
| Edited | Human | Human | no | Edited by you |
| Human | Human | Human | yes | Written by you |

### 4. ToolCall

| Property | Values |
|---|---|
| Status | Running, Done, Error |
| Expanded | boolean |
| Name, Args, Duration, Output | text |

- Vertical auto layout, Fill width, fill `surface-sunken`, radius `radius-sm`.
- **Head row:** horizontal, padding **6**/`space-2`, gap `space-2`:
  - chevron 14px `ink-muted` (rotated 90° when Expanded)
  - status icon: Running = `.Spinner`; Done = check 16 `ink-muted`; Error = x 16 `danger`
  - one text layer in `Machine/mono` with Fill width and truncation: the name in `agent`, then `(args)` in `ink`, as mixed styles
  - duration in `Machine/mono-small` `ink-muted`
- **Output** (shown when Expanded): padding `space-2` / `space-3` / `space-3` / **30** (top/right/bottom/left), mono 12/18 `ink-muted`.
- **`.Spinner`** (private, reused everywhere): a 14×14 ring with a 2px `agent-soft` stroke, plus a 90° arc on top in `agent`. For prototypes, rotate it with a looping Smart Animate.

### 5. ThinkingIndicator

| Property | Values |
|---|---|
| Level | Quiet, Narrated, Estimated |
| Label, Step, Time, Estimate | text |
| Progress | Use a number variable (0–100) bound to the fill width, or make 4 variants: 0, 25, 50, 75 |

- **`.Dots`:** three 5×5 `agent` circles, gap **3**. For a static frame, set the opacities to 25%, 100% and 60% so it reads as motion.
- **Quiet:** horizontal, gap `space-2`: Dots + label (14/20 medium, `agent`).
- **Narrated:** Quiet + `·` (`ink-subtle`) + step (14/20 `ink-muted`) + time (`Machine/mono-small` `ink-muted`).
- **Estimated:** a card, vertical, padding `space-3`/`space-4`, gap `space-2`, radius `radius-lg`, 1px `line`, fill `surface-raised`, max width 520.
  - Top row: Spinner + label (Fill) + estimate (mono-small) + Button Ghost sm "Cancel".
  - Track: height 6, radius `radius-pill`, fill `surface-sunken`. The bar inside is filled `agent` at the progress width.
  - Step: 13/20 `ink-muted`.
- Write the rule on the component's description: Quiet under 3s, Narrated 3–30s, Estimated after that.

### 6. AgentRun

Build **`AgentRun/Step`** first.

| Step property | Values |
|---|---|
| Status | Pending, Active, Waiting, Done, Error |
| Has detail, Has tools, Has duration | booleans |
| Label, Detail, Duration | text |

- Horizontal, padding `space-2`/`space-4`, gap `space-3`, align top:
  - icon slot 20×20, centred: Done = check `ink-muted`; Active = Spinner; Waiting = pause `attention`; Error = x `danger`; Pending = a 12×12 ring with a 1.5px `ink-subtle` inside stroke
  - content column (Fill), vertical gap `space-1`: label (14/20 `ink`; Pending = `ink-muted`), detail (13/20 `ink-muted`), and a tools frame (vertical, gap `space-1`) holding ToolCall instances
  - duration in mono-small `ink-muted`
- Row fill: Active = `agent-soft`, Waiting = `attention-soft`, all others none.

**AgentRun:**

| Property | Values |
|---|---|
| State | Running, Waiting, Done, Failed (drives the header icon and meta text) |
| Expanded | boolean |
| Title, Meta | text |

- A card: vertical, Fill up to max width 560, radius `radius-lg`, 1px `line`, fill `surface-raised`, **clip content**.
- **Header:** padding `space-3`/`space-4`, gap `space-2`: status icon (Running = Spinner; Waiting = pause `attention`; Done = check `ink-muted`; Failed = alert `danger`) · title 15/22 semibold, Fill, truncated · meta 13/20 `ink-muted` ("Step 3 of 5 · 1:14", or "Done in 1:14") · Button sm "Stop" with a 10×10 `ink` square (radius 2) as its icon, shown only while Running.
- **Segment bar:** horizontal, padding 0 / `space-4` / `space-3` / `space-4`, gap **3**, one segment per step, each Fill × 4px, radius `radius-pill`. Colours: Done `ink-muted` · Active `agent` · Waiting `attention` · Error `danger` · Pending `surface-sunken`.
- **Step list** (when Expanded): a 1px `line` top border, padding `space-1`/0/`space-2`, containing Step instances.
- **Toggle row:** a 1px `line` top border, padding `space-2`/`space-4`, gap `space-1`: chevron 14 + "Hide steps" or "Show all N steps", 13/20 `ink-muted`.
- Put a 5-step example on the page with every step status visible, plus a collapsed one.

### 7. Citation

**`Citation/Marker`:** State = Default, Active. Height 18, min width 18, padding 0/**4**, radius `radius-sm`, text `Component/cite` (Geist Mono 11/16 medium). Default: fill `agent-soft`, text `agent`. Active: fill `agent`, text `on-agent`. Sits 2px above the text baseline.

**`Citation/SourceCard`:** width 280, padding `space-3`, vertical, radius `radius-md`, fill `surface-raised`, 1px `line`, effect `shadow-pop`.
- Domain row: globe 12 + domain, 12/16 `ink-muted`, gap `space-1`.
- Title: 14/20 semibold `ink`, 2px above and below.
- Snippet: 13/20 `ink-muted`. This is the exact supporting sentence, never the page description.

**Citation:** Open = boolean, Align = Start, End. The marker, with the card placed 6px below it. Start = the card's left edge on the marker; End = its right edge (used near the screen edge).

### 8. SourceList

- **`SourceList/Item`:** horizontal, padding `space-2`/`space-3`, gap `space-2`, radius `radius-md`, 1px `line`, fill `surface-raised`, min width 180: Marker + a column holding the title (13/20 semibold, truncated) and the domain (12/16 `ink-muted`).
- **SourceList:** horizontal auto layout with **wrap**, gap `space-2`, items Fill with min width 180. In code it's a grid; wrap gets you the same result.

### 9. ApprovalCard

| Property | Values |
|---|---|
| Risk | Low, Medium, High |
| State | Pending, Approved, Denied |
| Has description, Has preview, Has edit | booleans |
| Title, Description, Tool, Target, Preview | text |

- A card: vertical, max width 560, radius `radius-lg`, 1px `line`, fill `surface-raised`, clip content.
- **Header:** padding `space-2`/`space-4`, gap `space-2`, fill `attention-soft`, text 13/20 semibold `attention`: pause icon · "Needs your approval" (Fill; becomes "Approval request" once decided) · risk Badge: Low = Neutral "Low impact", Medium = Attention "Changes data", High = Danger "Irreversible".
- **Body:** padding `space-3`/`space-4`, gap `space-2`: title (`Text/heading`) · description (14/22 `ink-muted`) · preview well (fill `surface-sunken`, radius `radius-sm`, padding `space-2`/`space-3`, mono 12/18: "tool →" in `ink-muted`, then the target and payload in `ink`).
- **Footer (Pending):** a 1px `line` top border, padding `space-3`/`space-4`, gap `space-2`: checkbox 16 + "Always allow in this chat" (13/20 `ink-muted`) · spacer (Fill) · Button Danger sm "Deny" · Button Quiet sm "Edit" · Button Primary sm "Approve".
- **Approved / Denied:** the footer is replaced by one row: a top border, padding `space-3`/`space-4`, gap `space-2`, 14/20 `ink-muted`: a check + "You approved this", or an x + "You denied this. The agent will not run it."
- Description rule: never show the "Always allow" checkbox in a real High-risk flow. Keep it in the component and hide it with a boolean.

### 10. AIError

| Property | Values |
|---|---|
| Kind | Failed, Limit |
| Has kept list, Has secondary | booleans |

- A card: vertical, max width 560, radius `radius-lg`, 1px `line`, fill `surface-raised`, clip content.
- **Header:** padding `space-3`/`space-4`, gap `space-3`. Failed: fill `danger-soft` with alert 18 `danger`. Limit: fill `attention-soft` with clock 18 `attention`. Then a column: title 15/22 semibold `ink`, reason 14/20 `ink`.
- **Kept from this run:** padding `space-3` / `space-4` / 0 / `space-4`; label 12/16 medium `ink-muted`; items (gap 2) are check 14 `ink-muted` + 13/20 text; the failed item is an x with text, both `danger`.
- **Footer:** padding `space-3`/`space-4`, gap `space-2`: Button Primary sm with the retry icon ("Retry from step 3") · Button Quiet sm.
- Limit never uses `danger`. That's a rule, so write it in the description.

### 11. StreamingText

`Text/body`, plus a caret: a 2×17 rectangle in `agent`, 2px after the last character. Streaming = boolean (shows the caret). For prototypes, blink it with a 500ms Smart Animate opacity loop.

### 12. ModelPicker

- **Trigger:** a chip (see PromptInput) with the model name + down chevron 14.
- **`ModelPicker/Option`:** Selected = boolean, Has badge = boolean. Padding `space-2`/`space-3`, radius `radius-sm`. Name 14/20 medium (+ Badge Agent) · description 13/18 `ink-muted` · check 16 `ink` on the right when Selected. Selected or hover: fill `surface-sunken`.
- **Menu:** width 300, padding `space-1`, radius `radius-md`, fill `surface-raised`, 1px `line`, `shadow-pop`, 6px below the trigger. "Auto" first.

### 13. PromptInput

| Property | Values |
|---|---|
| State | Empty, Typing, Busy |
| Focus | boolean (stroke `line-strong` → `ink`) |
| Has attachments | boolean |

- Container: vertical, max width 640, padding `space-2`, gap `space-2`, radius `radius-lg`, 1px `line-strong`, fill `surface-raised`.
- **`PromptInput/Attachment`:** padding `space-1` / `space-1` / `space-1` / `space-2`, gap `space-2`, radius `radius-sm`, fill `surface-sunken`: the type in mono 11 uppercase `ink-muted` · the name 13/20 · a 22×22 remove button (x 12, `ink-muted`).
- **Field:** padding `space-1`/`space-2`, min height 48, `Text/body`; placeholder in `ink-subtle`.
- **Bar:** horizontal, gap `space-1`:
  - plus icon button (32×32, radius `radius-md`, `ink-muted`)
  - mode chips
  - spacer
  - ModelPicker trigger
  - mic icon button
  - send button: 32×32 circle. Typing = fill `ink` with the up icon in `on-ink`. Empty = fill `surface-sunken` with the icon in `ink-subtle`. Busy = fill `ink` with a 10×10 `on-ink` stop square.
- **`.Chip`** (shared by mode chips and the model trigger): Pressed = boolean. Height 28, padding 0/`space-2`, gap `space-1`, radius `radius-sm`, 1px `line`, text 13/20 `ink-muted`. Pressed: fill `agent-soft`, no stroke, text and icon `agent`.

### 14. ChoicePrompt

- **`ChoicePrompt/Option`:** Selected, Recommended (booleans). Padding `space-3`, gap 2/`space-3`, radius `radius-md`, 1px `line-strong`, fill `surface-raised`: a 16px radio · a column with the label (14/22 medium, plus Badge Agent with the Agent mark reading "Recommended") and the consequence (13/20 `ink-muted`). Selected: a 2px `ink` stroke (1px stroke + 1px inner shadow, or simply 2px inside).
- **Card:** the same shell as ApprovalCard. Body: the asker row (a 22px `agent` disc avatar with an 8px `on-agent` dot · name 13/20 semibold · "is asking" 13/20 regular `ink-muted`) · the question (`Text/heading`) · options (gap `space-2`). Footer: Ghost sm "Let the agent decide" · spacer · Primary sm "Continue" (Disabled until an option is selected).
- State = Choosing, Answered ("You chose: …" in 14/22 `ink-muted`, footer hidden).

### 15. Message

Role = User, Assistant. Vertical, gap `space-2`, max width 640.
- **User:** aligned right. Bubble: fill `surface-sunken`, padding `space-2`/`space-4`, radius `radius-md`, max 80% width, `Text/body`.
- **Assistant:** no bubble, full width. Header row (gap `space-2`): the 22px avatar · name 13/20 semibold · time mono-small `ink-muted` · ProvenanceBadge. Body in `Text/body`. An optional footer row holds FeedbackBar, FollowUps or a disclaimer (12/16 `ink-muted`).

### 16. FeedbackBar

State = Idle, Up, Down (asking), Thanks.
- Icon row, gap 2: four 32×32 icon buttons (radius `radius-md`, icon 16 `ink-muted`): copy · retry · thumb · thumb rotated 180°. Pressed: fill `agent-soft`, icon `agent`.
- **Down:** a row below, gap `space-2`: "What went wrong?" (13/20 `ink-muted`) + four Chips.
- **Thanks:** check 14 + "Thanks. This helps tune future answers." (13/20 `ink-muted`).

### 17. FollowUps

Vertical, max width 560. Label "Suggested next" (12/16 medium `ink-muted`, 4px below). Each item: a 1px `line` top border, padding `space-2`/0, gap `space-2`, arrow 14 `ink-muted` + 14/20 `ink`; Hover = text `agent`. Three items at most.

### 18. UsageMeter

State = Normal, Low, Full.
- A card: vertical, max width 400, padding `space-3`/`space-4`, gap `space-2`, radius `radius-lg`, 1px `line`, fill `surface-raised`.
- Top row: label 14/20 semibold (Fill) · Badge (Low = Attention "Running low", Full = Danger "Limit reached") · percent in mono-small.
- Track: 6px, `radius-pill`, `surface-sunken`. Bar: Normal `ink` · Low `attention` · Full `danger`.
- Note row, space-between: "640 of 1,000 credits · resets Jan 1" (13/20 `ink-muted`) + an optional Button sm.

### 19. AutonomyControl

Property: Level = Ask, Risky (default), Auto. Boolean: Always-ask note.
- A card: vertical, max width 560, padding `space-3`/`space-4`/`space-4`, gap `space-2`, radius `radius-lg`, 1px `line`, fill `surface-raised`.
- Title row: `shield` 16 in `agent` + "How much can the agent do on its own?" 16/24 semibold.
- Three choice rows, built exactly like ChoicePrompt options (reuse that sub-component). Add a level meter at the right of each label: three bars 6×12, radius 2, gap 2. On = `agent` fill; off = `surface-sunken` fill with a 1px inside `line-strong` stroke. Ask = 1 on, Risky = 2, Auto = 3.
- Selected row: 2px `ink` (1px stroke plus 1px inner shadow), as in ChoicePrompt.
- Note: `pause` 14 in `attention` + 13/20 `ink-muted` "Always asks first, at any level: " followed by the list in `ink` medium.

### 20. ActionReceipt

State = Undoable, Expired, Undone, Final (no undo).
- A row card: horizontal, max width 560, padding `space-3`/`space-4`, gap `space-3`, radius `radius-lg`, 1px `line`, fill `surface-raised`, clip content.
- Icon disc: 24, `radius-pill`, `agent-soft` fill, `check` 14 in `agent`. Undone: `surface-sunken` fill, `undo` 14 in `ink-muted`.
- Text (Fill): title 14/20 medium; meta 12/16 `ink-muted` "Ops agent · just now". Expired adds " · Can no longer be undone".
- Ghost Button sm "View" + quiet Button sm with `undo` icon, "Undo" and a mono-small "10s".
- Undoable only: a timer line, 2px high, along the bottom edge, `agent`, width = time left. Prototype it with Smart Animate to 0 over 10s.

### 21. ProvenanceMeter

Property: Compact = off/on.
- Card (off): vertical, max width 400, padding `space-3`/`space-4`, gap `space-2`, radius `radius-lg`, 1px `line`, fill `surface-raised`. Top row: "Who wrote this" 14/20 semibold (Fill) + word count in mono-small `ink-muted`.
- Compact: no card and no top row, gap `space-1`.
- Bar: 6 high, `radius-pill`, `surface-sunken` track, clip content, 2px gaps between segments. AI-generated = `agent`; Edited by you = `human` at **55% opacity**; Written by you = `human`.
- Legend: wrap, gap `space-1`/`space-3`, 12/16 `ink-muted`. Key marks match ProvenanceBadge: a 7px circle for AI, 6px diamonds for both human kinds. Percent in mono-small `ink`.

### 22. SuggestionBlock

State = Pending, Streaming, Accepted, Rejected. Booleans: Reason, Original, Edit button.
- Pending/Streaming: vertical, max width 640, padding `space-3`/`space-4`, gap `space-2`, radius `radius-md`, **1px dashed** `agent`, fill `agent-soft` at 50%.
- Head: outlined agent Badge with mark ("AI suggestion" / "AI is writing…") + reason 12/16 `ink-muted`.
- Original: 14/22 `ink-muted`, strikethrough.
- Body: 15/24 `ink`. Streaming shows the caret from StreamingText and hides the actions.
- Actions: primary sm Accept (`check`), quiet sm "Edit first", ghost sm Reject in `danger`.
- Accepted: no fill, no radius, no padding except 16 left, a solid 2px `agent` left border only, filled agent Badge "AI-generated".
- Rejected: 1px dashed `line`, no fill. The body is replaced by `x` 14 + "Suggestion rejected. The original text stays." 13/20 `ink-muted`.

### 23. MemoryNotice

State = Saved, Updated, Forgotten.
- Hug-width row: padding `space-1`/`space-1`/`space-1`/`space-3` (Forgotten: right `space-3`), gap `space-2`, radius `radius-md`, fill `surface-sunken`, 13/20.
- `bookmark` 14 in `agent` (Forgotten: `x` in `ink-muted`).
- Text: "Remembered: " or "Memory updated: " in `ink-muted`, then the memory in `ink`.
- Ghost Buttons sm, **height 24**: "Manage" (optional), "Forget". Forgotten hides both and reads "Forgotten. The agent won't use this again."

---

## 5. Example screens

Rebuild `examples/agent-workspace.html` as frames, using only instances. Open it in a browser and capture these four states:

1. **Planning:** the user message + ThinkingIndicator Quiet
2. **Working:** AgentRun with steps 1–2 done and step 3 active (with a running ToolCall)
3. **Waiting:** step 4 Waiting + ApprovalCard Pending
4. **Answered:** the assistant Message with citations, a table, SourceList, FeedbackBar, FollowUps

Layout: a 1440-wide frame; sidebar 264 (fill `surface-raised`, right border `line`, padding `space-4`, UsageMeter at the bottom); header 56 (padding `space-3`/`space-5`, bottom border); a centred thread column, max 760, padding `space-6`/`space-5`, gap `space-5`; the composer at the bottom. Wire the four frames into a prototype (Smart Animate, after-delay transitions). That prototype is your best video post.

---

## 6. Quality checklist (before each publish)

- [ ] **No raw values.** Select all → Selection colours shows only variables. Every padding, gap and radius is bound (except the off-scale sizes listed above).
- [ ] **Both modes.** Switch the page to Dark: nothing disappears and no text is unreadable. The values already pass AA, so a failure means something is unbound.
- [ ] Names and properties match the code (`Variant=Primary`, `Status=Waiting`).
- [ ] Each component has a description (the first README sentence) and a link to its guidelines.
- [ ] Focus boolean present on Button, Chip, icon buttons, Citation marker, ChoicePrompt option, FollowUps item and ToolCall head.
- [ ] Provenance marks are a circle and a diamond, never two circles.
- [ ] Limits use `attention`, never `danger`.
- [ ] Every example uses realistic copy from the guidelines, not lorem ipsum.

## 7. Publishing

1. **Library:** Assets → Publish. Write a changelog line (for example "1.0 — 18 components").
2. **Free sample on Figma Community:** duplicate the file and delete all but the 11 sample components, Foundations and Read me. Set the cover from the `Cover` page, then publish. Put the landing-page link in the description. This is ongoing free discovery.
3. **Paid file:** deliver it through your store as a "duplicate this file" link, or as an exported `.fig`.
4. **Keep it in sync:** when the code changes, update `design-system/project`, then rerun `node scripts/build-figma-tokens.js` and re-import. Record the change on the Changelog page.
