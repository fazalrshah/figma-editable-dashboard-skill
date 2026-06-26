# Browser and Computer Control Workflow

## Required Capabilities

Browser-control access is required because the target Figma file is often only editable inside the user's already logged-in Chrome session. Computer-use is required as the fallback when canvas operations are not exposed cleanly through browser automation.

## Figma Browser Workflow

1. Claim the existing Figma tab rather than opening a duplicate tab when the user is already viewing the correct file.
2. Confirm the visible canvas and page match the user's latest instruction.
3. Prepare the SVG in local files.
4. Copy the SVG payload as clipboard MIME type `image/svg+xml`.
5. Paste into the Figma canvas.
6. Position the selected pasted frame using Figma's properties panel, keyboard nudging, or drag operations.
7. Leave comments unresolved unless the user explicitly asks to resolve them.
8. Take a screenshot after placement.
9. Finalize the browser tab as a deliverable, keeping it open.

## Clipboard Paste Notes

The key technical step is putting SVG source on the clipboard as SVG, not as PNG:

```js
const svg = await fs.promises.readFile("dashboard.svg", "utf8");
await page.evaluate(async (svgText) => {
  const item = new ClipboardItem({
    "image/svg+xml": new Blob([svgText], { type: "image/svg+xml" }),
    "text/plain": new Blob([svgText], { type: "text/plain" }),
  });
  await navigator.clipboard.write([item]);
}, svg);
await page.keyboard.press(process.platform === "darwin" ? "Meta+V" : "Control+V");
```

If browser clipboard permissions block the write, use computer-use to approve the permission prompt or manually paste via the system clipboard.

## Positioning Under Comments

When comments are pinned over an existing design:

- Do not move the comments unless asked.
- Paste the new frame at the same canvas coordinates as the old updated frame.
- If necessary, keep the old design beneath the new one so pins still visually align.
- Add a large label such as `Updated` only when requested.

## Cursor Walkthrough

For review, move the visible cursor over each changed region and explain in chat:

- Top bar text changes.
- Card title replacements.
- Axis labels.
- Navigation dots.
- Graph legend repositioning.
- Graph bar-width and stacked-segment fixes.
- Cursor state groups for animation.

Keep each explanation short and tied to the visible pointer location.
