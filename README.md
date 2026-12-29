# StudioScale GE

A lightweight, open-source drawing toolkit for architecture students and designers, with English and Georgian interfaces.

## What it does

- Convert real-world dimensions to drawing dimensions and back at any positive 1:n scale.
- Compare rectangular drawing bounds with an A0–A4 sheet and margins; suggest a scale from a list of commonly used ratios.
- Generate a metric vector scale bar as an SVG with physical dimensions in millimetres.

## Use it

Download this repository, unzip it, and open `index.html` in a modern web browser. No installation, account, internet connection, API key or build step is required. Once deployed with GitHub Pages, the same app works online.

Example: a real 10 m length at 1:100 prints as 100 mm. An SVG bar for 10 m at 1:100 has a 100 mm bar, plus padding and labels.

The sheet planner tests the entered width and height in that orientation, with equal margins on four sides. Its suggested scale is the smallest listed denominator that fits, or the next whole-number denominator above the mathematical minimum when none of the listed ratios fit. Allow additional room for labels, dimensions and title blocks.

**Important:** This is a drawing aid rather than a building-code or engineering tool. The screen previews are illustrative, not physically calibrated. Print or import vector bars at original size and verify the printed bar with a ruler; some software may rescale SVG imports.

## Project structure

- `index.html` — interface
- `styles.css` — responsive visual style
- `scales.js` — reusable calculation functions
- `app.js` — interaction, formatting, translations and file export
- `tests.js` — automated calculation tests

Run the tests using Node.js:

```sh
node tests.js
```

## Privacy

All calculations run in the browser; no account or analytics is built into the application. The application makes no network requests for calculation data.

## Status

Initial prototype (v0.1.1). Designed as a starter project for a student maintainer with AI-assisted implementation. It is not yet a widely adopted project and no adoption figures or outside contributions are claimed.

## Contributions

Suggestions, bug reports, translation corrections and small improvements are welcome. See CONTRIBUTING.md for guidance.

## License

MIT. Review the license and copyright notice before publishing.
