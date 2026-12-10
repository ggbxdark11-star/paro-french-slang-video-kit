# PARO French slang video kit

Editable Remotion source for the French–Pashto portrait video shown in the reference image: soft white cards, a light grid background, Afghan and French flag circles, PARO and student characters, large French text, and Pashto explanations.

This repository contains one historical example (`FrenchSlang`) with its narration, timing, script, fonts, and art. It contains no rendered MP4 or API key. The example is a **visual starting point**; its old script and timing are not approval for another production video.

## Open the example

Requires Node.js 20.19+, 22.13+, or 24+.

```bash
npm ci
npm run check
npm run dev
```

Open the Studio URL printed by `npm run dev`, then select `FrenchSlang`. The composition is 1080 × 1920 at 60 fps. `npm run check` checks TypeScript, contiguous timing, required assets, and the Remotion bundle. It does not export a video.

## Make another lesson in this style

1. Read [AGENTS.md](AGENTS.md), then obtain a video ID and approved French/Pashto script from the owner.
2. Replace the lesson text and poses in `src/FrenchSlang.tsx`. Keep the cards in the same visual system; `src/ui.tsx` holds the shared layout, fonts, and colors.
3. Generate one approved narration file and place it in `public/vo/`. Point the `<Audio>` element to it. Do not commit API keys, raw ElevenLabs responses, or voice generation caches.
4. Rebuild `src/french-slang-timing.json` from the new recording. Each cue has `chapter`, `line`, `frame`, `frames`, `text`, `hold`, and optional word timing in milliseconds. Cues must be contiguous and cover the composition duration in `src/Root.tsx`.
5. Preview in Studio, check every card for text fit and spoken sync, then run `npm run check`.
6. Export only after the owner explicitly says **render**. The `npm run render` command is provided for that approved step. Store the MP4 locally in `out/`; it is ignored by Git.

The sample source uses an older, longer script. New PARO lessons must follow the current Content Head rules, including a reserved ID, owner-approved Pashto, one voice file, 60 fps, static card text, a silent quiz countdown, and no checkmark or popup sound. Do not copy the sample's topic, duration, or wording without approval.

## Files

- `src/FrenchSlang.tsx`: example lesson content and scene logic
- `src/ui.tsx`: reusable visual components
- `src/french-slang-timing.json`: narration cues for the example
- `data/french-slang-script.json`: the example's spoken script
- `public/`: background, character art, flags, fonts, and sample narration

The PARO art and narration are supplied for PARO production. This repository does not grant a general reuse license for them.
