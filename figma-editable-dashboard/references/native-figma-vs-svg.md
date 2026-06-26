# Native Figma Nodes vs SVG Paste

## Decision Rule

Use native Figma creation when a reviewer or designer must keep editing object properties in Figma's right panel: corner radius, auto layout, constraints, component properties, variants, text styles, variables, and effects.

Use SVG paste when the agent has browser access to a logged-in Figma session but no API/MCP edit access. SVG paste is a practical way to create editable vector/text layers instead of flat PNGs.

## What SVG Paste Preserves

- Separate visual layers when the SVG is built from simple elements.
- Text objects for `<text>` nodes in many Figma imports.
- Vector shapes for `<rect>`, `<circle>`, `<line>`, and `<path>`.
- Group names from `id` attributes in many cases.
- Visual rounded corners from `<rect rx="...">`.

## What SVG Paste May Not Preserve

- Native Figma `cornerRadius` controls. Rounded rectangles may import as vectors with rounded geometry.
- Auto layout frames.
- Constraints and responsive resizing rules.
- Figma components/variants.
- Variables and styles.
- Editable chart data.

## Native Figma Creation Pattern

When a Figma API/plugin/MCP edit path is available, build with native objects:

```js
const frame = figma.createFrame();
frame.name = "Scene 01";

const card = figma.createRectangle();
card.name = "Token usage card";
card.resize(420, 240);
card.cornerRadius = 14;
card.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 } }];
card.strokes = [{ type: "SOLID", color: { r: 0.9, g: 0.92, b: 0.95 } }];
frame.appendChild(card);
```

Use this path for cards, pills, buttons, filters, and graph highlight boxes when later radius editing matters.

## SVG Fallback Pattern

Build the SVG with simple primitives and semantic IDs:

```svg
<g id="Token_usage_card">
  <rect x="0" y="0" width="420" height="240" rx="14" fill="#FFFFFF" stroke="#E6E9EF"/>
  <text x="28" y="40" font-family="Inter, Arial" font-size="16" font-weight="700">Token usage breakdown</text>
</g>
```

Paste it as `image/svg+xml` through Chrome. Validate that the result is editable, then document any native-setting limitation.

## Communication Template

If the user notices the rounded-corner setting issue, say:

> The dashboard is editable because it was pasted as SVG vectors/text, but SVG import can turn rounded rectangles into vector geometry instead of native Figma rectangles with editable radius fields. For the next pass, I should rebuild the card/button/filter layers through a native Figma API/plugin path where `cornerRadius` is set directly.
