---
name: figma-editable-dashboard
description: Build editable dashboard scenes in Figma from briefs, screenshots, client comments, PPT/PDF references, or existing templates. Use when an agent must create dashboard UI variants that remain editable in Figma, paste or update them through a logged-in browser session, preserve comment pins for review, sanitize client-branded examples, document changes, or prepare motion-ready frames for After Effects/Lottie. Requires browser-control access to the user's logged-in Figma session, with computer-use as the fallback for visual UI operations.
---

# Figma Editable Dashboard

## Overview

Create dashboard frames that are editable in Figma, not flat PNGs, then place them in the user's existing Figma file through browser automation. Prefer native Figma node creation when available for properties such as corner radius; use SVG paste as a practical fallback when only browser access is available.

## Requirements

- Browser-control access to the user's logged-in Figma session is mandatory for opening the file, pasting frames, positioning work under comments, and walking the cursor through changes.
- Computer-use is mandatory as a fallback when browser automation cannot reach a Figma canvas interaction, modifier key, context menu, or drag target.
- Figma edit permission is required in the target file. If a Figma MCP/API tool reports no edit access, continue with browser paste only when the user is logged in and can edit in Chrome.
- Local shell access is needed to generate SVG assets, render PNG previews, and build change logs.
- Use a Figma native API/plugin/MCP path when client requirements demand native Figma settings such as `cornerRadius`, auto layout, constraints, or component variants. SVG paste produces editable vectors/text, but rounded corners may become vector geometry rather than editable Figma radius fields.

## Workflow

1. Gather source context.
   - Read the brief, PPT/PDF, screenshots, existing Figma template, and visible comment pins.
   - Convert requirements into a visible checklist: dashboard scenes, graph types, menu states, cursor states, logo/brand constraints, and motion states.
   - Capture before screenshots if the user asks for logs or if comments are already placed.

2. Choose the editability path.
   - Use native Figma node creation first when an available tool can edit the file. This keeps rectangle corner radius, fills, strokes, and text as native Figma settings.
   - Use generated SVG paste when native access is blocked. Keep shapes as `<rect>`, `<circle>`, `<line>`, `<text>`, and grouped paths. Avoid raster screenshots except for non-editable references.
   - Read [references/native-figma-vs-svg.md](references/native-figma-vs-svg.md) before promising native corner radius support.

3. Build the dashboard scene source.
   - Generate reusable primitives: cards, top bar, sidebar, graph grids, axis labels, legends, bars, callouts, cursor states, and placeholder rows.
   - Name groups semantically: `Scene_01`, `Token_usage_chart`, `Cursor_state_filled`, `Status_dots_after_Debug`.
   - Use actual text nodes for client-visible labels when the brief requests text. Use neutral gray placeholder shapes where labels must be visually suggested but not readable.
   - For graph revisions, make bar widths intentional and graph-specific. Keep stacked segment coordinates flush to avoid visible gaps in production.
   - Include separate frames/scenes for animation states: start, hover, selected nav, popup, graph highlight, cursor outline, cursor filled.

4. Render and inspect before Figma paste.
   - Render the SVG to a PNG preview.
   - Inspect the preview for text overlap, blank cards, off-grid bars, inaccessible contrast, misplaced comments, and logo leakage.
   - Sanitize public examples by removing client logos, embedded base64 images, customer names, avatars, and proprietary comments.
   - The bundled scripts can sanitize and render examples:
     ```bash
     node figma-editable-dashboard/scripts/sanitize_svg_branding.mjs input.svg figma-editable-dashboard/assets/sample-dashboard-editable.svg --replace "OldProduct=ProductOps" --replace "Old Dashboard=Ops Dashboard"
     node figma-editable-dashboard/scripts/render_svg_png.mjs figma-editable-dashboard/assets/sample-dashboard-editable.svg figma-editable-dashboard/assets/sample-dashboard-preview.png
     ```

5. Paste into Figma through the browser.
   - Open or claim the user's Chrome/Figma tab with browser controls. See [references/browser-control.md](references/browser-control.md).
   - Put the SVG on the system/browser clipboard as `image/svg+xml`.
   - Paste into the current Figma canvas, then position the selected pasted frame exactly where the updated design belongs.
   - If comments need review, do not resolve them unless the user explicitly asks. Move or paste the updated design under the existing comment pins so the reviewer can compare pins to fixes.

6. Verify in Figma.
   - Zoom out and confirm the frame is visible, editable, and aligned with the relevant comments.
   - Click a few shapes/text elements if possible to confirm they are editable vectors/text, not one PNG.
   - For rounded-corner requirements, check whether the selected object exposes Figma corner-radius controls. If not, document that SVG import preserved the rounded visual but not native radius settings.
   - Take after screenshots for the change log.

7. Create a change log.
   - Record every comment addressed, what changed, before/after screenshots, and whether comments were left open or resolved.
   - Include implementation method: native Figma nodes, SVG paste, manual browser placement, or computer-use fallback.
   - Read [references/change-log.md](references/change-log.md) for the recommended log structure.

8. Walk the user through the result.
   - Move the visible cursor over each changed area in Figma.
   - Explain one change at a time in chat: what the comment asked, where it is fixed, and any limitation.
   - Keep the Figma file open as the deliverable.

## Dashboard Design Rules

- Build the actual dashboard screen first, not a marketing hero or decorative landing page.
- Keep operational dashboards quiet and scannable: restrained colors, consistent spacing, compact controls, and repeated chart patterns.
- Use rounded cards sparingly and consistently. If future Figma edits need native radius settings, create the card as a native Figma rectangle.
- Keep text inside controls small enough to fit. Use placeholders when real text is not needed.
- Graphs should look designed: aligned gridlines, believable axes, varied but consistent bar widths, flush stacked segments, and legends moved away from filter/header lines.
- Cursor states should be separate named groups for animation handoff.
- Never publish client logos, proprietary names, avatars, or comment screenshots in open-source samples without sanitizing.

## Common Failure Modes

- Pasted SVG is editable but does not expose Figma's native rounded-corner field. Use native Figma node creation for that requirement.
- Figma comments are resolved too early. Leave them open when the user wants to review fixes.
- A generated dashboard becomes a single bitmap. Rebuild it as SVG/native nodes and paste as `image/svg+xml`.
- Bars have visible gaps between stacked colors. Round pixel heights and draw segments flush.
- Public repo screenshots still include a client logo. Run sanitization and inspect the final PNG manually.

## Bundled Resources

- `scripts/sanitize_svg_branding.mjs`: removes embedded images and replaces client labels with generic text.
- `scripts/render_svg_png.mjs`: renders an SVG preview to PNG using `sharp`.
- `references/native-figma-vs-svg.md`: explains when to use native Figma creation versus SVG paste.
- `references/browser-control.md`: browser/computer-use procedure for logged-in Figma files.
- `references/change-log.md`: format for client review logs.
- `assets/sample-dashboard-editable.svg`: sanitized editable dashboard sample.
- `assets/sample-dashboard-preview.png`: sanitized sample screenshot.
