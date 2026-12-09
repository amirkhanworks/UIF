---
name: reel-editor
description: Edit the user's talking-head reels in their own 7 editing styles (split screen, paper drawer, whiteout, caption edit, layered head, b-roll style, card list) with the Remotion setup in video-studio/. Use when the user sends raw footage, asks to edit a reel, names one of these styles, or asks for captions, a cutout or a title card for a video.
---

# Reel editor

Every reel is 1080x1920, 30 fps, rendered with Remotion in `video-studio/`. Graphics come from Canva when they're easier to design than to code. The finished MP4 goes back to the user.

## 0. Make sure the tools are there

```bash
bash video-studio/setup.sh
```

Run it at the start of every session. It's fast once everything is installed. Remotion renders with the pre-installed headless browser (set in `remotion.config.ts`), because Remotion's own download site is blocked here.

## 1. Get the footage

- **Attached to the chat:** copy it into `video-studio/public/`.
- **Google Drive link:** download it with the Google Drive connector into `video-studio/public/`.
- **VideoDB:** use it only when the user asks to search long footage for moments, or to cut clips there. The free plan is small (2 uploads, 3 renders), so don't spend it on what Remotion does here.

Give files short names: `clip.mp4`, `broll1.mp4`, `card1.png`. Footage is git-ignored, so never commit it.

## 2. Prepare

- **Captions:** `.venv/bin/python tools/transcribe.py public/clip.mp4 public/words.json` (run from `video-studio/`). Show the user any words that look misheard (names, brands, Hinglish) and fix them in the JSON before rendering.
- **Cutout** (layered head only): `.venv/bin/python tools/cutout.py public/clip.mp4 public/cutout.webm`. It's slow on CPU (about 1–3 s per second of video), so cut only the seconds the effect needs, with `ffmpeg -ss START -t LEN`.

## 3. The styles

Build each style as a component in `src/styles/` and register it in `src/Root.tsx`, with the text, timings and file names as props so it can be reused. Drive every animation from `useCurrentFrame()` (spring or interpolate). Never use CSS animations, Framer Motion or timers, because they don't render frame by frame.

**Brand look:** off-white `#F4F3EF` panels, black `#111`, white captions. Bold sans (Inter, 800–900) paired with a serif italic for accent words. Accent colors: yellow `#F5D90A` highlight pill, link blue `#2F5BEA`, green `#22C55E` headings. Icons come from `lucide-react` only.

| Style | Layout |
|---|---|
| **Split screen** | Top ~45% is an off-white panel with a product or UI graphic (screenshot, or an animated score dial that counts up). One caption line sits on the seam, with the brand word in link blue. The face clip fills the bottom, cropped with `objectFit: cover`. |
| **Paper drawer** | The same split as split screen. The top panel has a ring of small avatar or agent icons that orbit and pop in one by one, with a blue pill counter in the middle ("78 sub-agents") that counts up. A black caption pill sits on the seam. |
| **Whiteout** | A full-screen off-white card that fades in over the clip: Lucide bookmark icon, huge bold word ("SAVE"), serif italic line under it ("this reel"), and a small plain line near the bottom. Already built in `src/styles/Whiteout.tsx`. |
| **Caption edit** | Top panel has a small label line and two avatar circles joined by "+" (for example "me + co-founder"). A bold caption on the seam ("me and my IIT"). The face clip sits below. |
| **Layered head** | The full-frame face clip. Two-level captions at chest height: a small line ("and then") over a huge bold word ("applying"). For the text-behind-head moment, stack the clip, then the big text, then `cutout.webm` (`<OffthreadVideo transparent>`). |
| **b-roll style** | Black background. At the top: a small caps label ("THE JOB HUNT"), a big serif italic number with a word ("5 steps"), and a row of pills (FIND, RESUME, APPLY, CHECK, WAIT) where the current step is yellow. The b-roll clip sits in the middle and a white caption ("for each") goes below it. |
| **Card list** | Black background. A green serif numbered heading ("8. Leadership") over a card holding a YouTube-style thumbnail with its title and channel line. Each item slides in. Thumbnails come from the user or Canva. |

**Captions in every style:** show 1–3 words at a time from `words.json`, pop each one in with a spring, and use bold white with a soft shadow. Keep them clear of the top 250 px and bottom 350 px, where Instagram's UI covers the frame.

## 4. Check before sending

1. Render stills at 3–4 key frames (`npx remotion still src/index.ts <Id> out/f.png --frame=N`) and look at them. Check that no text is cut off, the face isn't cropped at the forehead, and captions aren't covered by Instagram's UI.
2. Render the MP4: `npx remotion render src/index.ts <Id> out/<name>.mp4 --crf=18`.
3. Send it with SendUserFile, along with one line on what to tweak next.

## 5. Graphics from Canva

Use the Canva connector for anything easier to design than to code, like thumbnails, cards or logos. Export as PNG into `public/`. Keep the user's Canva brand kit colors in step with the brand look above.
