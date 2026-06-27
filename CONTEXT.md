# Sky Height Tool — Project Context

## What this is
A web app that decodes a Sky: Children of the Light Outfit QR Code to determine the player's character height (on a ~0–14 scale). The original logic comes from [dream10325/sky-cotl-height-tool](https://github.com/dream10325/sky-cotl-height-tool) (MIT).

## Stack
- **React 19** + **TypeScript** (strict mode)
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin — no `tailwind.config.js`)
- **Vite 8** (bundler: rolldown)
- **jsqr** for QR scanning
- Ready to deploy on **Vercel** (`vercel.json` included)

## Project structure
```
src/
├── main.tsx              # Root mount
├── App.tsx               # State owner: result, error, loading
├── index.css             # @import "tailwindcss" + @theme (custom dark colors)
├── types.ts              # HeightResult { current, tallest, shortest, scale, height_raw }
├── lib/
│   ├── height.ts         # calculateStats(), decodeAndCalculate() — CORE: DO NOT ALTER LOGIC
│   └── qr.ts             # scanQR(), preprocess(), binarize() — CORE: DO NOT ALTER LOGIC
├── hooks/
│   └── useQR.ts          # Hook: processFile(file) / processURL(url) → manages result/error/loading
└── components/
    ├── UploadCard.tsx     # Drop zone, file input, camera button (<input capture="environment">), URL text input, status
    ├── ResultsCard.tsx    # Grid of result items + HeightBar
    └── HeightBar.tsx      # Gradient bar (0–14) with white marker + label
```

## Critical constraints
1. **src/lib/height.ts** and **src/lib/qr.ts** contain the original decoding/scanning logic ported verbatim from the HTML file. The math, regex patterns, and algorithm flow must NOT be changed — they are battle-tested against real Sky QR codes.
2. The camera button opens the **native phone camera** (uses `<input type="file" capture="environment">`), not an in-browser video stream.
3. Dev server runs **localhost only** (`--host 127.0.0.1`).
4. The `@tailwindcss/vite` plugin handles imports, nesting, transforms — no PostCSS config needed.

## How the decoding works
- **Method A**: Looks for `"body"` base64 marker (`ImJvZHki`) in the QR data → extracts `height` and `scale` floats → `calculateStats()`
- **Method B**: Standard `o=` base64 URL → parses `h`/`s` keys from decoded JSON-like text
- **Formula**: `currentHeight = 7.6 - 8.3 * scale - 3 * height`
  - Tallest: height clamped to -2.0
  - Shortest: height clamped to +2.0
- Valid range: −1 to 15 (clamped/error if outside)

## QR scanning pipeline
`File → FileReader.readAsDataURL → Image element → scanQR()` which:
1. Draws the image to an offscreen canvas at 5 different scales
2. Runs 7 preprocessing/binarization passes per scale
3. Calls jsQR on each result

## Running
```bash
npm run dev      # Dev server on 127.0.0.1
npm run build    # tsc + vite build → dist/
npm run preview  # Preview production build
```