# REFERENCE_ANALYSIS.md

Source video: `WhatsApp_Video_2026-12-28_at_8.32.13_PM.mp4` (`media_1798476287042_6c580fbf.mp4`, duration `00:48`, filmed off a curved desktop monitor in a dimly lit room).

> **Methodological Note & Honest Limitations**
> - Frames were inspected directly via the video reader at ~1-second intervals (`00:00` through `00:48`, 49 frames). Sub-second frame extraction (0.25s via `ffmpeg`/`cv2`) was unavailable in this environment because neither `ffmpeg` nor OpenCV is installed.
> - Physical camera perspective distortion (curved monitor, off-axis angle, phone auto-exposure brightening red blooms, ambient desk/keyboard reflections) was mentally normalized so only the **digital website inside the monitor bezel** is analyzed.
> - Small micro-copy inside project thumbnails, tiny skill bullet lines, and exact hex values under camera exposure are approximated and explicitly noted with confidence levels below.
> - The creator's personal brand (`ABISHEAK`), personal portrait, commercial prices, and video-editing project thumbnails belong to the reference author and are replaced strictly at the content layer with editable placeholders (`YOUR NAME`, `Split Smart`, `Time-Up`, future slots).

---

## 1. Frame-by-Frame Reverse Engineering Timeline

| Timestamp | Visible Section | Element Position (Monitor Coords) | Background Appearance | Animation Behavior | Transition Direction | Approx. Timing | Confidence | Frame Ref |
|---|---|---|---|---|---|---|---|---|
| `00:00` | Preloader / Opening | Huge faint cropped `HELLO`/`...LOO` top-left; single centered uppercase tagline | Dark charcoal (`#101010–#181818`), minimal red glow emerging | Static hold fading into Hero | Fade / zoom reveal | ~1s visible | High | `frame_00` |
| `00:01–00:06` | Hero (`#home`) | Slim top navbar; Left: eyebrow, chunky bold white uppercase name (NO dot), compact role/info & small pill buttons; Right-center: side-profile portrait facing left with blazing neon orange-red visor | Dark charcoal left (`#0c0808`) bleeding into intense crimson-orange circular halo behind head, diagonal laser streaks, fine embers | Continuous visor pulse, subtle haze drift, diagonal streak glints | Steady hold before scroll | ~5s hold | High | `frame_01..06` |
| `00:07` | Hero → Stats Transition | Dimmed hero portrait framed behind angular dark aperture vignette | Explosive radial warp-speed red ember streaks fanning outward from center | Scroll-linked zoom/depth push | Forward depth / vertical scroll | ~1s | Medium-High | `frame_07` |
| `00:08–00:09` | Stats Strip (`#stats`) + top of `PROJECTS.` | 3 compact dark-red glass cards centered horizontally (`+` / `%` red superscripts); `PROJECTS.` heading peeking below at `00:09` | Vivid crimson volumetric fog + scattered bright embers & bokeh | Cards settle cleanly in center; numbers appear bold white | Vertical scroll upward | ~1.5–2s | High | `frame_08..09` |
| `00:10–00:12` | Projects Intro (`#projects`) | `PROJECTS.` centered near top + thin subtitle bar; open glowing crimson space below | Large bright glowing orange-red bokeh orbs (`Class B`) + fine embers (`Class A`) | Orbs drift & pulse continuously before cards enter | Vertical scroll | ~2–3s | High | `frame_10..12` |
| `00:13–00:14` | Projects Entrance | Cards sweeping horizontally from right-to-center in a 3D perspective deck/stack | Deep crimson atmospheric glow + drifting embers | Perspective horizontal fan-in deck sweep | Right-to-left 3D cascade into grid | ~1.5–2s | High | `frame_13..14` |
| `00:15–00:17` | Projects Grid (`#projects`) | Compact centered `3×2` grid (~62% monitor width) of vibrant colorful rectangular thumbnails (gold, cyan, emerald, purple, blue, amber) | Deep scarlet haze left/center; dense bright embers surrounding grid | Cards retain vivid native colors against red field | Vertical scroll downward to About | ~2.5s | High | `frame_15..17` |
| `00:18–00:21` | About (`#about`) | Left: bold white `ABOUT` stacked over crimson/white name + compact dark translucent bordered panel containing bio & 2×3 mini items; Right: tilted monochrome B&W portrait card | Strong red haze centered left/behind portrait + glowing embers | Smooth scroll reveal; portrait angled subtly | Vertical scroll | ~3s | High | `frame_18..21` |
| `00:22–00:26` | Services & Pricing (`#services`) | Centered uppercase heading; 4–5 compact horizontal stacked dark glass rows inside narrow column with right-aligned price/indicator | Deep crimson haze center-left + drifting embers | Sequential scroll reveal / vertical expansion | Vertical scroll | ~4s | Medium-High | `frame_22..26` |
| `00:27–00:29` | Technical Skills (`#skills`) | Centered bold uppercase heading; compact 2-column grid of slim dark translucent rectangles with bright red thin accent bars | Rich crimson nebula glow + embers | Fast scroll reveal; all rows compact enough to view together | Vertical scroll | ~2.5s | High | `frame_27..29` |
| `00:30–00:31` | My Arsenal (`#arsenal`) | Centered uppercase heading; tight single horizontal row of small glowing square colored icon tiles with tiny labels | Bright red glow pool directly behind & below tiles + bokeh | Subtle float/glow; sits closely above Contact heading | Vertical scroll | ~1.5s | High | `frame_30..31` |
| `00:32–00:39` | Contact (`#contact`) | Centered `GET IN TOUCH` eyebrow + `CONTACT.`; compact left-aligned direct-contact pill right above narrow red-glowing form card: **Row 1**: Name | Email, **Row 2**: Message textarea, **Row 3**: centered glowing red `Send Message` pill button | Dark charcoal top-right transitioning into intense bright red glow around/beneath form; vivid orange-red bokeh orbs (`Class B`) + drifting embers (`Class A`) | Continuous ambient ember/orb drift; cursor hovers button at `00:36` | Close-up camera push-in (`00:34–00:37`) — *camera zoom, NOT website zoom* | High | `frame_32..39` |
| `00:40–00:45` | Rapid Scroll Back Up | Reverses through `MY ARSENAL.` → `TECHNICAL SKILLS.` → `PROJECTS.` → `STATS` | Continuous unbroken fixed red volumetric field + streaking embers | Fast scroll-back (user scrolling mouse upward, NOT autoplay loop) | Vertical scroll upward | ~5s | High | `frame_40..45` |
| `00:46–00:48` | Return to Hero | Identical resting hero composition as `00:01–00:06` | Identical crimson halo + diagonal lines | Continuous subtle atmospheric pulse | Resting top state | ~2s | High | `frame_46..48` |

---

## 2. Continuous vs. Scroll-Driven vs. Camera Movement Separation

- **Camera Movement (DO NOT recreate)**: Phone panning slightly left/right, zoom-in close-up at `00:34–00:37`, curved monitor bezel perspective, desk/RGB keyboard glow.
- **Continuous Website Animation**: Single fixed full-viewport atmospheric canvas running smoothly regardless of scroll (`Class A` small drifting embers, `Class B` large blurred pulsing orange-red bokeh orbs, `Class D` low-frequency crimson haze drift, subtle Hero visor pulse).
- **Scroll-Triggered Website Animation**: Hero depth aperture push (`00:07`), Stats reveal, Projects 3D right-to-left fanned deck sweep into `3×2` grid (`00:13–00:16`), About split reveal, Services row stagger, Skills red-bar draw, Arsenal icon rise, Contact panel reveal & scroll-dependent red glow intensity.
- **Loop Behavior**: Does **not** auto-loop — the creator manually scrolled down (`00:06–00:38`) and scrolled rapidly back to the top (`00:40–00:46`).

---

## 3. Sampled Color Palette (Normalized from Monitor Frames)

- Base charcoal-black: `#090909` / `#0c0808`
- Surface dark panel: `#120606` (translucent)
- Deep blood haze: `#3A0505` / `#790000`
- Saturated crimson glow: `#C40000`
- Primary neon red: `#FF1010`
- Visor / bokeh molten orange-red: `#FF3A12` / `#FF6A24`
- Crisp primary text: `#FFFFFF`
- Secondary muted text: `#A8A0A0`

---

## 4. Mismatch Report (Previous Build vs. Reference Monitor)

1. **Hero Typography & Density**
   - *Current*: Used narrow condensed `Barlow Condensed` + trailing red dot on name + tall multi-block copy (`eyebrow` + `name` + `roles` + `bio` + `2 big buttons` + `status pill`).
   - *Reference*: Chunky, wide, ultra-bold white grotesk (`ABISHEAK` with **NO** trailing red dot), much tighter compact left stack.
   - *Fix*: Switch hero name to heavy bold `Space Grotesk`/`Inter` (`font-extrabold`/`900`, tight tracking), drop trailing dot on Hero name only, tighten spacing & scale to exact monitor proportions, keep portrait slightly larger and centered closer to right-middle with pure circular orange-red halo layer directly behind the head.

2. **Navbar Links**
   - *Current*: 6 links including `HOME` (`HOME`, `PROJECTS`, `ABOUT`, `SERVICES`, `SKILLS`, `CONTACT`).
   - *Reference*: 5 compact links (`PROJECTS`, `ABOUT`, `SERVICES`, `SKILLS`, `CONTACT`), logo on left acts as Home, compact red pill button on far right.
   - *Fix*: Match exact 5-link minimal nav.

3. **Background Architecture**
   - *Current*: Single monolithic `ParticleBackground.tsx` without centralized config, missing distinct particle classes (no occasional `Class C` transition light streaks or `Class E` foreground embers) and lacking clean modular separation.
   - *Fix*: Create `src/config/animationConfig.ts`, `src/config/themeConfig.ts`, `src/components/EmberCanvas.tsx`, `src/components/GlowOrb.tsx`, `src/components/LightStreaks.tsx`, and `src/components/CinematicBackground.tsx` implementing Classes A–E cleanly with scroll-linked haze intensity.

4. **Hero-to-Stats Transition (`00:07`)**
   - *Current*: Subtle fade/scale only.
   - *Fix*: Add crisp angular dark-crimson perspective aperture overlay + warp-speed streak burst via GSAP ScrollTrigger (`00:07`).

5. **Projects Grid (`00:13–00:17`)**
   - *Current*: Wide cards (`max-w-6xl`), noisy `FEATURED`/`UPCOMING` badges & overlay text permanently covering every thumbnail.
   - *Reference*: Compact centered `3×2` colorful thumbnail wall (`max-w-4xl`), minimal/clean borders, clean image-first presentation (titles appear cleanly on subtle hover / detail modal), entering with a real **right-to-left 3D fanned deck sweep**.
   - *Fix*: Tighten grid to `max-w-4xl` image-first cards, remove permanent top-left pills cluttering thumbnails, build true right-to-left 3D fanned deck GSAP ScrollTrigger sweep.

6. **About Section (`00:18–00:21`)**
   - *Current*: Loose bio paragraphs directly on the background + 6 large icon highlight boxes.
   - *Reference*: **Compact dark translucent red-bordered panel** on the left holding bio + small compact highlight labels, paired closely with the tilted B&W portrait on the right.
   - *Fix*: Wrap bio + 2×3 compact highlight chips inside a sleek compact dark-red glass panel directly matching `00:20–00:21`.

7. **Services & Pricing (`00:22–00:26`)**
   - *Current*: Large puffy rows (`py-5`) inside `max-w-4xl`.
   - *Reference*: Narrower (`max-w-2xl`), tighter sleek horizontal stacked rows with crisp right-aligned editable scope/price indicator and thin red borders.
   - *Fix*: Tighten proportions & align cleanly to `max-w-2xl` with honest editable placeholders (no fabricated prices).

8. **Technical Skills & My Arsenal (`00:26–00:31`)**
   - *Current*: Large tall padded skill cards pushing the section way taller than 1 viewport.
   - *Reference*: Ultra-compact slim rectangular cards (`max-w-3xl`, tight padding, crisp thin red bar, compact labels) + tight single horizontal row of smaller glowing square icons (`48–56px`) closely above `CONTACT.`.
   - *Fix*: Compact both sections so `TECHNICAL SKILLS.` + `MY ARSENAL.` sit densely and rhythmically like `00:28–00:31`.

9. **Contact Form (`00:31–00:39`) — #2 Highest Priority**
   - *Current*: **Extra `SUBJECT` row** made the form significantly taller than the compact rectangle shown at `00:34–00:38`, and form width was too wide (`max-w-3xl`).
   - *Reference*: Narrow centered compact red-bordered form (`max-w-xl`), **Row 1**: Name | Email, **Row 2**: Message textarea, **Row 3**: centered compact glowing red `Send Message` button.
   - *Fix*: Remove the extra `SUBJECT` row so the form matches the exact 2-row + centered button silhouette of `00:34–00:38`, narrow to `max-w-xl`, tune exact red outer border glow & internal bottom-center radial wash, and place animated glowing orbs independently around the form edges!

---

## 5. Details Not Fully Determinable from the Video

- Exact font file used by the original creator (matched closely with `Inter` / `Space Grotesk` ExtraBold–Black).
- Exact micro-copy inside the Services/Pricing accordion rows when expanded (replaced with honest editable developer service placeholders).
- Exact original creator's B&W portrait and hero cutout (approximated with dedicated layered `/images/hero-portrait.jpg` and `/images/about-portrait.jpg` assets — fully replaceable in `public/images/`).
- Exact mouse-follow behavior of background embers (video does not show strong cursor attraction, so particles drift autonomously with very subtle gentle parallax only).
