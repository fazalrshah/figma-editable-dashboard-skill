# Figma Editable Dashboard Skill

Reusable agent skill for turning dashboard briefs, screenshots, and client comments into editable Figma dashboard scenes.

The workflow was extracted from a real dashboard iteration where the agent had to:

- Read a client brief and screenshots.
- Find and adapt a Figma dashboard template.
- Create multiple editable dashboard variants, not PNG mockups.
- Update a logged-in Figma file through Chrome.
- Keep comments open for client review.
- Document exactly what changed with screenshots.
- Prepare cursor and scene states for later After Effects/Lottie animation.

## Requirements

- Browser-control access to a logged-in Figma session.
- Computer-use fallback for canvas clicks, drags, keyboard shortcuts, and permission prompts.
- Figma edit permission in the target file.
- Node.js for helper scripts.
- Optional `sharp` dependency for rendering SVG previews.

## Important Limitation

SVG paste creates editable vectors and text, but it may not preserve native Figma settings such as the right-panel rounded-corner field. If a project requires editable Figma `cornerRadius`, create those objects through native Figma API/plugin/MCP commands instead of relying only on SVG paste.

## Install For Codex

Copy the skill folder into your Codex skills directory:

```bash
cp -R figma-editable-dashboard ~/.codex/skills/
```

Then ask:

```text
Use $figma-editable-dashboard to convert this dashboard brief into editable Figma scenes and document the workflow.
```

## Use With Claude Or Other Agents

The skill is plain Markdown plus scripts, so other agents can use it by reading:

```text
figma-editable-dashboard/SKILL.md
```

The agent must still have browser controls and computer-use style controls for Figma canvas work.

## Sample Project

This repo includes a sanitized sample based on the dashboard workflow. Client logos and proprietary names were removed.

![Sanitized editable dashboard sample](figma-editable-dashboard/assets/sample-dashboard-preview.png)

Sample assets:

- Editable SVG: [figma-editable-dashboard/assets/sample-dashboard-editable.svg](figma-editable-dashboard/assets/sample-dashboard-editable.svg)
- PNG preview: [figma-editable-dashboard/assets/sample-dashboard-preview.png](figma-editable-dashboard/assets/sample-dashboard-preview.png)
- Sample notes and Figma link: [examples/sample-project/README.md](examples/sample-project/README.md)

## Regenerate The Sample

```bash
npm install
node figma-editable-dashboard/scripts/sanitize_svg_branding.mjs path/to/input.svg figma-editable-dashboard/assets/sample-dashboard-editable.svg --replace "OldProduct=ProductOps" --replace "Old Dashboard=Ops Dashboard"
node figma-editable-dashboard/scripts/render_svg_png.mjs figma-editable-dashboard/assets/sample-dashboard-editable.svg figma-editable-dashboard/assets/sample-dashboard-preview.png
```

## Repository Structure

```text
figma-editable-dashboard/
  SKILL.md
  agents/openai.yaml
  references/
  scripts/
  assets/
examples/sample-project/
```

## License

MIT

<!-- fazalshah-personal-site:start -->
## Author and engineering notes

Published by [Fazal Shah](https://fazalshah.com/). Explore my local AI experiments, Mac hardware test notes, agent engineering articles, and public tools on my [personal website](https://fazalshah.com/).

[All public repositories](https://github.com/fazalrshah?tab=repositories) · [YouTube builds and walkthroughs](https://www.youtube.com/@fazalrshah)
<!-- fazalshah-personal-site:end -->
