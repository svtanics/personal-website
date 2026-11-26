# Assets — Photo Convention

No AI-generated images are used on this site. All photos are real (optionally
upscaled/light-edited by the owner). Drop files into the folders below and tell
the agent; it will wire them into the pages.

## Folders
- `assets/portraits/` — profile/hero photo. Suggested: `yizen.jpg` (square, ≥ 400×400).
- `assets/projects/` — one image per side project. Name to match the project
  slug (e.g. `orbit-simulator.jpg`, `workflow-bot.jpg`).
- `assets/hobbies/` — hobby photos (e.g. `aviation.jpg`, `hiking.jpg`).

## Formats
JPG or WebP preferred. Keep each file under ~500 KB for fast loads.

## How wiring works
When a photo is added, the agent swaps the emoji placeholder for an `<img>` with
the emoji as a fallback (`onerror`), so a missing file never breaks the layout.
Project cards: `assets/projects/<slug>.jpg`
Hobby cards: `assets/hobbies/<slug>.jpg`
Hero avatar: `assets/portraits/yizen.jpg`
