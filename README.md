# Before the Church Splits — trailer scaffold

A [Remotion](https://www.remotion.dev) project scaffolding the 8-second
signing-table teaser for *Before the Church Splits*. Timing, camera moves,
on-screen text, and audio cue placement are coded in from the shot script;
real photography/footage and audio are **not** included — this repo has no
video/audio generation available, so it ships as a build-and-render
scaffold for a designer/editor to finish.

## What's here

- `src/BeforeTheChurchSplits/BeforeTheChurchSplits.tsx` — sequences the three
  scenes on the timeline (00:00–00:02, 00:02–00:05, 00:05–00:08).
- `src/BeforeTheChurchSplits/scenes/` — one component per scene, with the
  camera moves (dolly back/up, push-in), text animation, and timing already
  built:
  - `TitleImpact.tsx` — on-screen line, synced to the impact hit.
  - `RevealShot.tsx` — dolly back + up, reveals table/author/attendees/branding/room.
  - `BookPush.tsx` — push in on the book, golden light, soft crowd behind.
- `src/BeforeTheChurchSplits/PlaceholderPlate.tsx` — the dashed gold cards
  standing in for real photos/video. **Replace these with `<Img>`/`<Video>`**
  once assets exist.
- `src/audioCues.ts` — the full SFX/music/VO/ambience timing map (frame-accurate),
  for whoever records narration or scores the piece.
- `src/BeforeTheChurchSplits/AudioCueDebugStrip.tsx` — shown in Studio preview
  (`debug: true` in `Root.tsx`) so you can see which audio cue should be
  sounding at any point on the timeline. Turn it off for the final render.

## Getting started

```bash
npm install
npm start        # opens Remotion Studio to preview/scrub the timeline
npm run render    # renders out/before-the-church-splits.mp4
```

## Finishing it for real

1. Drop photos/video into `public/` (e.g. `public/video/signing-table.mp4`,
   `public/images/book-cover.jpg`) and swap each `<PlaceholderPlate>` for a
   Remotion `<Img>`, `<Video>`, or `<OffthreadVideo>` pointing at
   `staticFile('...')`.
2. Record the VO line ("It starts long before.") and the music/SFX/ambience
   beds per `src/audioCues.ts`, drop them in `public/audio/`, and add
   `<Audio>` tracks in `BeforeTheChurchSplits.tsx`.
3. Set `debug: false` in the `defaultProps` of the `Composition` in
   `src/Root.tsx` before the final render.
4. `npm run render`.
