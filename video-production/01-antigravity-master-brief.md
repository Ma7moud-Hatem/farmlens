# MASTER PRODUCTION BRIEF v2.0 (CINEMA DIRECTOR'S CUT) — FarmLens Videos (`v1` & `v2`)
**Target Agent:** Antigravity Hydrogen (High Mode)  
**Mandatory Skills to Load & Follow First:**
1. `.agents/skills/remotion-cinema-craft/SKILL.md` *(12 cinema rules, 5-layer stack, 6 GB RAM flags, visual QA loop)*
2. `.agents/skills/ffmpeg-broadcast-audio-mastering/SKILL.md` *(EBU R128 `-16 LUFS` voice mastering, 48 kHz SFX, hard-mute for Piper TTS)*
3. `.agents/skills/farmlens-scientific-storytelling/SKILL.md` *(5 signature cinema set-pieces + strict ISEF/ISF Claim-Gating)*

**Objective:** Build a festival-grade, visually unforgettable programmatic video studio (`video-studio/`) for **FarmLens** (Regeneron ISEF PLNT & Egyptian ISF), delivering two Full HD (`1920×1080 @ 30fps`) masters:
- **Video 1 (`v1` — Scientific Story & Evidence Separation):** ~2:50 – 3:05 min
- **Video 2 (`v2` — Live Prototype, Fault Injection & App v0.3.0 Demo):** ~2:05 min

---

## 0. CRITICAL PARALLEL WORKFLOW (START IMMEDIATELY)
This pipeline fuses **three independent media streams**:
1. **Peshoy's 4 clips (READY NOW):** `v1_s2_peshoy.mp4`, `v1_s4_peshoy.mp4`, `v1_s6_peshoy.mp4`, `v2_peshoy.mp4`. Locate them in the workspace.
2. **Mahmoud's 7 clips (FILMING IN PROGRESS — Drop-In Slots):** `v1_s1.mp4`, `v1_s3.mp4`, `v1_s5.mp4`, `v1_s7.mp4`, `v2_s1.mp4`, `v2_s3.mp4`, `v2_s4.mp4` → `media/raw/mahmoud/`.
3. **5 Cinematic AI B-Roll Clips from Omni Flash (10s each, 16:9 — Drop-In Slots):**
   - `broll_01_farmer_dilemma.mp4`
   - `broll_02_lab_to_field_collapse.mp4`
   - `broll_03_root_zone_cross_section.mp4`
   - `broll_04_node_on_tree_field.mp4` *(uses `hardware/pi-cam-case/images/concept-on-trunk.jpg` with Ken Burns as smart automatic fallback until `.mp4` lands)*
   - `broll_05_farmer_relief_voiceover.mp4` → `media/raw/broll/`.

**Immediate Goal:** Build the entire `video-studio/`, master Peshoy's 4 clips now, build **100% of the cinema motion graphics (NO flat HTML cards!)**, synthesize the 48 kHz SFX pack, wire dynamic drop-in slots via `media/processed/manifest.json`, render preview builds + 4 high-res centerpiece stills, and run the mandatory FFmpeg visual QA loop so that dropping Mahmoud's + Omni Flash clips later requires only `./scripts/render_all.sh`.

---

## 1. THE ANTI-POWERPOINT CINEMA MANDATE (v2.0 UPGRADE)
**Strict Aesthetic Standard:** **Apple Keynote × Vox Documentary × National Geographic Precision AgTech**.
- **ZERO flat React UI cards, bullet-list slides, or linear opacity fades.**
- **Every scene runs inside the 5-Layer Film Stack:**
  1. `BgMesh` (drifting deep botanical obsidian `#091511` → `#0B3D2E` + 0.3x parallax dot grid)
  2. Assets (`<OffthreadVideo>` for footage; `KenBurns` for all stills)
  3. Cinema Motion Graphics wrapped in `Camera25D` (virtual camera push-in, subtle 3D parallax, max ONE glowing hero color per frame)
  4. `Grade` (soft-light color grade unifying live webcam, AI B-roll, and phone screenshots)
  5. `ProceduralGrain` (3.5% animated film grain) + `Vignette`
- **Cinematic J-Cuts / L-Cuts:** Overlap audio by `6–9 frames (~0.25–0.3s)` across speaker/B-roll handoffs where speech allows so transitions flow like a documentary film rather than abrupt jump cuts.
- **6 GB RAM Host Constraint:** Render with `--concurrency=2 --image-format=jpeg --jpeg-quality=92 --crf 17` (fallback `--concurrency=1` if needed). Never OOM Chromium.

---

## 2. AUDIO MASTERING & 48 kHz SOUND DESIGN
Follow `.agents/skills/ffmpeg-broadcast-audio-mastering/SKILL.md`:
- Normalize all speaker clips (`v1_s4_peshoy` `-25.3 dB` and `v2_peshoy` `-17.3 dB` + Mahmoud's 7 clips) via two-pass EBU R128 **`loudnorm=I=-16:TP=-1.5:LRA=9`** with highpass (`80 Hz`), presence EQ (`3 kHz`), gentle compression, and **30 fps CFR conform**.
- Export companion `processed/v2_s4_audio.wav` (48 kHz mono) so `AudioReactiveWaveform` (`useAudioData()`) reacts to the **real Piper Arabic TTS audio**.
- Strip AI audio (`-an`) and conform all 5 Omni Flash clips to `1920×1080 @ 30fps`.
- Expose `TRIM_PESHOY_REPEAT = true` in `preprocess_media.py` to invisibly excise Peshoy's duplicated sentence (`0:05–0:22` in `v1_s4_peshoy.mp4`) under a full-screen cutaway.
- Pre-roll SFX (`48 kHz WAV`) **2–3 frames BEFORE** each visual hit.
- **HARD MUTE music bed (`0%` volume)** during the live **Piper TTS** playback window in `v2_s4`.

---

## 3. VIDEO 1 (`v1`) — CINEMA SCENE-BY-SCENE CHOREOGRAPHY

### Scene 1 — `v1_s1` [SLOT: Mahmoud ~27s] + `broll_01` + `broll_02`
- **`0:00 → 0:09` (Heart Hook — `broll_01_farmer_dilemma.mp4`):** Full-screen golden-hour Egyptian farmer examining wilted tomato leaf `[تصوير توضيحي]`. Mahmoud's voice enters immediately; minimalist translucent edge callouts drift in gently (`يروي زيادة؟ 💧` vs. `يرش مبيد؟ 🧪`) without obscuring the farmer's face.
- **`0:09 → 0:17` (Match-Cut to Mahmoud):** Smooth visual cut to Mahmoud (`Hero Speaker`, subtle `1.00 → 1.05` push-in) + animated **FarmLens** emblem + crisp RTL Lower Third (`محمود حاتم & بيشوي نسيم | معهد الكوزن المصري الياباني EJ-KOSEN`).
- **`0:17 → 0:27` (Mind Shock — Set-Piece #1: `broll_02_lab_to_field_collapse.mp4`):** Full-screen lab-to-field shatter `[تصوير توضيحي]` + `[دليل من الأدبيات]`. Giant `150px` `tabular-nums` typography climbs to **`99.35%`** (Emerald bar), holds 15 frames, then fractures and drops physically to **`31.4%`** (Crimson bar, **`-67.95%`** delta) alongside FAO **`40%`** badge. Directional emerald light-sweep transition into Scene 2.

### Scene 2 — `v1_s2_peshoy.mp4` [LIVE FILE: 32.1s] — Set-Piece #2 (ECG Flatline)
- **`0:00 → 0:16` (Merged Signals Defect — 2.5D Split-Screen):** Peshoy on the Right (RTL anchor); Left canvas shows two living optical beams (`صورة الورقة` + `حساس التربة`) colliding inside a murky crimson bottleneck producing a false alarm while a small crisp green leaf waveform proves `الحقيقة: نبتة سليمة`.
- **`0:16 → 0:32` (The Dead `50.0%` ECG Flatline):** Peshoy glides smoothly into a rounded glass PiP corner. Center stage (`Camera25D`): **`ECGFlatlineMonitor`** displays a living blue moisture pulse — the instant Peshoy mentions sensor disconnect, an SVG connector snaps apart (`⚡ UNPLUGGED`) and the wave **flatlines horizontally in glowing crimson** stamped **`50.0% — قيمة وهمية مضللة`** `[مثبت برمجياً]`.

### Scene 3 — `v1_s3` [SLOT: Mahmoud ~36s] — Set-Piece #3 (Live `0.594` Curve + Prism) + `broll_03`
- **`0:00 → 0:12` (Live Mathematical Coordinate Proof `[مثبت حسابياً]`):** Full-screen dark scientific coordinate plane (`Camera25D`):
  - `x-axis`: ثقة النبتة السليمة (`0% → 100%`) | `y-axis`: درجة الخطر (`0.0 → 1.0`).
  - Glowing dashed crimson alarm threshold at **`0.50`**.
  - Monospace formula types in: `R = 0.6c + 0.4S` (`S = 0`).
  - Luminous dot traces `y = 0.6c`, pierces **`0.50` at `c = 83.3%`** (lighting the upper-right zone crimson: `منطقة الإنذار الكاذب`), and locks at **`(99%, 0.594)`** with a crisp warning pulse: **`إنذار مرض كاذب لنبتة سليمة 99%!`**. Intentional **18-frame hold**.
- **`0:12 → 0:20` (Optical Evidence Separation Prism):** The crimson risk beam shoots directly into a 2.5D translucent glass **Prism**, refracting into **4 glowing parallel channels** (`V`, `W`, `Q`, `A`). Camera pushes into **`[V]` القلق البصري**: giant number rolls smoothly **`0.594 → 0.01`** with emerald chime (`-98.3% خفض في الخطر الكاذب`).
- **`0:20 → 0:30` (Subsurface Root-Zone Magic — `broll_03_root_zone_cross_section.mp4`):** Full-screen macro soil cutaway `[تصوير توضيحي]` with thin animated technical callout pins (`مجس سطحي` · `مجس عميق` · `عداد تدفق — لتر فعلي`).
- **`0:30 → 0:36` (Living Plant Record & Economics):** Split-screen with Mahmoud + floating SVG **ArUco** registration wireframe (`يوم 1 → 3 → 7`) + crisp pills: **`أوفلاين 100%`** · **`$50 – $150`**.

### Scene 4 — `v1_s4_peshoy.mp4` [LIVE FILE: 44.9s — 4 Dynamic Visual Beats] + `broll_04`
- **Beat 1 (`0:00 → 0:06` — `broll_04_node_on_tree_field.mp4`):** 6-second cinema slice of the field-mounted node `[تصوّر ميداني للتثبيت]` with subtle floating local mesh topology (`ESP32` ↔ `Wi-Fi محلي` ↔ `Raspberry Pi 4 · صفر إنترنت`).
- **Beat 2 (`0:06 → 0:22` — Quality & Freshness Laser Scanner):** Split-screen Peshoy + animated optical aperture scanner verifying `حدة الصورة (Laplacian) ✅` and `حداثة الحساسات (UTC) ✅` (covers repeat trim invisibly) → decisive stamp: **`ممنوع التخمين — Abstention Over Guessing`**.
- **Beat 3 (`0:22 → 0:33` — Specular Phone Alert #1):** `SpecularPhoneStage` displays `presentation/framed/06_camera_live_hud_ar_light.png` in 2.5D perspective with animated frosted lens-clean prompt (`⚠️ نظّف العدسة وأعد التصوير`).
- **Beat 4 (`0:33 → 0:44` — Sensor Inspection Resolution):** Smooth 2.5D camera pan to sensor inspection overlay (`🔧 افحص توصيل حساس التربة`) resolving to emerald check `نتيجة واضحة وسليمة`.

### Scene 5 — `v1_s5` [SLOT: Mahmoud ~32s] — Phase 1 HIL, 3D App Stage & Phase 2 Integrity
- **`0:00 → 0:10` (Phase 1 HIL Verification `[تحقق معملي HIL]`):** Sleek dark telemetry console ticks off 3 fault-injection scenarios in rhythmic staggered hits (`فصل الحساس → غير متاح ✅`, `تغبيش العدسة → امتناع ✅`, `نبتة سليمة 99% → V = 0.01 ✅`).
- **`0:10 → 0:19` (3D Specular Phone Stage):** Full-screen `Camera25D` floating choreography of `03_dashboard_healthy_ar_light.png`, `04_dashboard_blight_alert_voiceover_ar_dark.png`, and `05_dashboard_water_stress_en_light.png` with animated diagonal glass light-sweep, glowing emerald badge **`Piper TTS · صوت عربي أوفلاين`**, and shield **`إرشادي فقط`**.
- **`0:19 → 0:32` (Phase 2 Targets — Scientific Integrity Spotlight):** Cut back to Mahmoud on *"وبكل شفافية علمية..."* (100% eye contact), then sweep into Amber-accented telemetry stage `[أهداف المرحلة الثانية — لم تُقَس حقلياً بعد]` with two crisp radial SVG arc gauges sweeping smoothly to **`≥ 85%`** (حساسية الكشف) and **`≥ 20%`** (خفض الإنذارات الكاذبة) above a sleek 12-week 5-variant timeline (`A · B · C · D · D−`).

### Scene 6 — `v1_s6_peshoy.mp4` [LIVE FILE: 10.7s] — Core Philosophy Anchor
- Hero Peshoy with cinematic bottom gradient; 3 bold kinetic Arabic pillars land cleanly on his exact rhythm:
  1. `0:01` **إيه اللي شايفه** (`V / W`)
  2. `0:03` **إيه اللي مش متأكد منه** (`Q`)
  3. `0:05` **إيه الخطوة الجاية** (`A`)
  4. `0:07` Luminous emerald sweep: **`4 أدلة · قرار واحد`**

### Scene 7 — `v1_s7` [SLOT: Mahmoud ~5s] + `broll_05` + Brand Stinger (~8.5s total)
- Mahmoud delivers *"قرار واحد صادق…"* (`2.5s`) → seamless cinematic cross-dissolve into **`broll_05_farmer_relief_voiceover.mp4`** (`[تصوير توضيحي]`: farmer smiling at phone → majestic crane-up over sunset tomato rows) while Mahmoud finishes *"يحمي المحصول، يصون الميه، ويحفظ تعب المزارع. شكرًا لحضراتكم."*
- Final `3.0s`: Deep obsidian fade into **`BrandStinger`** — animated radial emerald rays behind `docs/readme-icon.png` + **`FarmLens`** + **`أربعة أدلة. قرار واحد صادق.`** + `EJ-KOSEN · Regeneron ISEF` + warm emerald chime.

---

## 4. VIDEO 2 (`v2`) — LIVE PROTOTYPE & FAULT-INJECTION CHOREOGRAPHY

### Scene 1 — `v2_s1` [SLOT: Mahmoud ~16s] — Hardware Tour Intro
- Clean opening cinema title bar: **`FarmLens v0.3.0 — العرض العملي وحقن الأعطال`**.
- Full-frame Mahmoud beside the physical hardware; sleek minimal edge telemetry callouts (`100% Offline Hotspot` · `3.3V–5V DC آمن` · `CAD v004 PETG`) + brief 3s corner Ken Burns inset of `hardware/pi-cam-case/images/cad-front.jpg`.

### Scene 2 — `v2_peshoy.mp4` [LIVE FILE: 32.3s] + Full 10s `broll_04`
- **`0:00 → 0:18`:** Split-screen Peshoy + animated optical leaf-scan graphic → local Wi-Fi signal flow (`Pi Camera → Raspberry Pi 4 → Flutter App`).
- **`0:18 → 0:32` (Hollywood Field Reveal):** Full 10-second **`broll_04_node_on_tree_field.mp4`** (`[تصوّر ميداني للتثبيت]`) plays full-screen while Peshoy describes mounting the node high on a tree/post, with Peshoy gliding into a sleek rounded corner PiP for the final 4 seconds.

### Scene 3 — `v2_s3` [SLOT: Mahmoud ~40s] + `broll_03` Cutaway + Set-Piece #4 (Live Fault HUD)
- **`0:00 → 0:06`:** Crisp 4.5s slice of **`broll_03_root_zone_cross_section.mp4`** (`[تصوير توضيحي]`) right on *"على عمقين — سطحي وعميق — مع عداد تدفق فعلي"*, cutting right back to Mahmoud's close-up on the real ESP32 & Pi.
- **`0:15 → 0:27` (LIVE FAULT #1 — Lens Blur):** Keep Mahmoud's live hands/screen 100% unobstructed. Top-right sharp telemetry HUD snaps in: `LIVE FAULT #1 · BLUR_DETECTED` → `QUALITY GUARD: BLOCKED` → `النظام امتنع عن التخمين!`.
- **`0:27 → 0:40` (LIVE FAULT #2 — Probe Unplugged):** Top-right telemetry HUD #2: `LIVE FAULT #2 · PROBE_UNPLUGGED` → crossed-out `~~50%~~` → **`W: غير متاح (UNAVAILABLE)`** + green **`V: الكاميرا مستمرة ✅`**.

### Scene 4 — `v2_s4` [SLOT: Mahmoud ~41s] + Set-Piece #5 (Real Audio-Reactive Piper TTS) + `broll_05`
- **`0:00 → 0:20`:** Support Mahmoud's live phone footage OR `SpecularPhoneStage` 2.5D carousel (`02`, `03`, `06`, `09`) with crisp feature tags (`اكتشاف تلقائي` · `عربي/إنجليزي` · `فحص فوري` · `أعلى 3 توقعات`).
- **`0:20 → 0:31` (Piper TTS Spotlight):** Music **HARD MUTES (`0%`)**. **`AudioReactiveWaveform`** driven by real `useAudioData(v2_s4_audio.wav)` pulses live across the lower bar labeled **`Piper TTS · صوت عربي أوفلاين بدون إنترنت`**.
- **`0:31 → 0:41`:** Highlight provenance badge **`[حقيقي / محاكاة]`** + **`[إرشادي فقط]`** → final 4s cross-dissolve to the uplifting crane-up finale of **`broll_05_farmer_relief_voiceover.mp4`** (`[تصوير توضيحي]`) → **`BrandStinger`**.

---

## 5. WORKSPACE STRUCTURE & IMMEDIATE EXECUTION CHECKLIST
Build inside `video-studio/` (gitignored `node_modules/`, `out/`, `media/processed/`):
1. Read all 3 skills in `.agents/skills/` (`remotion-cinema-craft`, `ffmpeg-broadcast-audio-mastering`, `farmlens-scientific-storytelling`).
2. Locate Peshoy's 4 `.mp4` files and verify repo asset paths (`app/assets/fonts/`, `docs/readme-icon.png`, `presentation/framed/`, `hardware/pi-cam-case/images/`).
3. Scaffold `video-studio/` with Remotion 4 (`remotion`, `@remotion/cli`, `@remotion/media-utils`, `@remotion/transitions`), copy `theme.ts` from `.agents/skills/remotion-cinema-craft/assets/theme.ts`, and copy local `Cairo` + `Plus Jakarta Sans` fonts into `video-studio/public/fonts/`.
4. Build `scripts/preprocess_media.py`, `scripts/generate_sfx.py` (48 kHz WAVs), and `scripts/render_all.sh`. Run preprocessing on Peshoy's 4 clips and generate `media/processed/manifest.json`.
5. Implement all cinema components (including all 5 Set-Pieces, `CinematicBrollLayer`, `SpeakerFrame`, `KineticCaption`, and graceful animated drop-in placeholders for missing Mahmoud/Omni Flash clips).
6. Render preview videos (`out/v1_preview.mp4`, `out/v2_preview.mp4` with `--concurrency=2`) AND the 4 full-res centerpiece stills (`still_0594.png`, `still_prism.png`, `still_phones.png`, `still_phase2.png`).
7. **Execute Mandatory Visual QA Loop:** Extract frames with FFmpeg, inspect EVERY extracted frame for Arabic RTL shaping, BiDi numbers, safe margins, single-glow restraint, and claim-gating badges; fix any visual defect and re-render before reporting completion.
8. Print the exact 1-line command Mahmoud runs once his 7 clips (`media/raw/mahmoud/`) and 5 Omni Flash clips (`media/raw/broll/`) are ready.
