# MASTER PRODUCTION BRIEF — FarmLens Competition Videos (`v1` & `v2`)
**Target Agent:** Antigravity Hydrogen (High Mode)  
**Role:** Senior Film Director, Motion Graphics Architect & Video Engineer (Remotion 4 + FFmpeg + SVG/Canvas Motion)  
**Objective:** Build a broadcast-grade, visually breathtaking programmatic video production studio (`video-studio/`) for **FarmLens** (Regeneron ISEF PLNT & Egyptian ISF), delivering two complete master videos:
- **Video 1 (`v1` — Scientific Story & Evidence Separation):** ~2:50 – 3:05 min
- **Video 2 (`v2` — Live Prototype, Fault Injection & App v0.3.0 Demo):** ~2:05 min

---

## 0. CRITICAL PARALLEL WORKFLOW (START IMMEDIATELY)
This pipeline fuses **three independent media streams**:
1. **Peshoy's 4 clips (READY NOW):** `v1_s2_peshoy.mp4`, `v1_s4_peshoy.mp4`, `v1_s6_peshoy.mp4`, `v2_peshoy.mp4`. Locate them in the workspace.
2. **Mahmoud's 7 clips (FILMING IN PROGRESS — Drop-In Slots):** `v1_s1.mp4`, `v1_s3.mp4`, `v1_s5.mp4`, `v1_s7.mp4`, `v2_s1.mp4`, `v2_s3.mp4`, `v2_s4.mp4`.
3. **5 Cinematic AI B-Roll Clips from Omni Flash (10s each, 16:9 — Drop-In Slots):**
   - `broll_01_farmer_dilemma.mp4` (10s)
   - `broll_02_lab_to_field_collapse.mp4` (10s)
   - `broll_03_root_zone_cross_section.mp4` (10s)
   - `broll_04_node_on_tree_field.mp4` (10s)
   - `broll_05_farmer_relief_voiceover.mp4` (10s)

**What You Must Build Right Now:**
- Build the entire `video-studio/` Remotion + FFmpeg project.
- Pre-process and visually master all 4 of Peshoy's clips (`loudnorm -16 LUFS`, EQ, compression, optional repeat trim).
- Build **100% of the custom animated motion graphics, data charts, HUDs, 3D phone showcases, Arabic RTL kinetic captions, sound design SFX, and transitions**.
- Wire **smart Drop-In Slots** for both Mahmoud's 7 clips (`media/raw/mahmoud/`) and the 5 Omni Flash B-roll clips (`media/raw/broll/`):
  - When a file is **missing**, render a high-craft animated placeholder showing exact filename, target duration, and script/visual preview (for `broll_04`, even animate `hardware/pi-cam-case/images/concept-on-trunk.jpg` with slow Ken Burns as an automatic fallback until the `.mp4` lands!).
  - The moment Mahmoud drops his `.mp4` files and the 5 Omni Flash `.mp4` files into those folders and runs `./scripts/render_all.sh`, the pipeline auto-probes exact durations, master-normalizes every speaker clip, mutes B-roll audio cleanly, and renders both final Full HD master videos with **zero manual timeline edits**.

---

## 1. VISUAL IDENTITY & ART DIRECTION ("Botanical Cyber-Precision")
Visual North Star: **Apple Keynote × Vox Explainer Documentary × National Geographic Precision AgTech**.  
High contrast, ultra-clean breathing room, razor-sharp typography, tactile glassmorphism, zero generic stock templates.

### Master Technical Specification
- **Canvas:** `1920x1080` (Full HD 16:9) @ `30 fps` (Matches Peshoy's 30fps native rate while rendering SVG charts, Arabic typography, Omni Flash B-roll, and 3x `presentation/framed/*.png` mockups in razor-sharp 1080p; 720p speaker feeds sit cleanly inside smart-upscaled full frames or rounded glassmorphic split-screen cards so resolution differences disappear).
- **Color Palette (Strict Brand Tokens from `scientific-foundation/`):**
  - Deep Botanical Obsidian: `#091511` → `#0B3D2E` radial gradient + subtle animated coordinate dot-grid (`opacity: 0.07`) & slow ambient emerald bokeh drift.
  - Accent Leaf Emerald (`Healthy / V = 0.01`): `#16A34A` / glow `#22C55E`
  - Water Accountability Blue (`W / Two-Depth / Flow`): `#0284C7` / glow `#38BDF8`
  - Evidence & Targets Amber (`Q / Phase 2 Targets`): `#D97706` / glow `#FBBF24`
  - Legacy Defect & Fault Crimson (`0.594 / False Alarm / Unplugged`): `#DC2626` / glow `#EF4444`
  - Porcelain White: `#F7FAF8` | Glass surface: `rgba(11, 61, 46, 0.48)` + `backdrop-filter: blur(18px)` + `1px solid rgba(247, 250, 248, 0.14)`.
- **Typography (100% Local Repo Fonts — Zero Arabic Shaping Bugs):**
  - **Arabic Primary (`dir="rtl"`):** `Cairo` (Black 900 / Bold 700 / SemiBold 600) — load directly from `app/assets/fonts/`.
  - **English / Scientific Tags:** `Plus Jakarta Sans` (Bold / SemiBold) — load directly from `app/assets/fonts/`.
  - **Math / Telemetry / Reason Codes:** `JetBrains Mono` (or crisp monospace) for `0.594`, `0.01`, `V / W / Q / A`, `BLUR_DETECTED`, `UNAVAILABLE`.

### Editorial & Cinematography Rules
1. **The 4-Second Visual Pulse Rule:** Never leave a static talking head on screen for more than **4–5 seconds**. Fluidly orchestrate 4 layout modes:
   - **Cinematic B-Roll Takeover (Omni Flash 10s clips):** Full-screen `1920x1080` AI B-roll with subtle color-grade match (deep emerald shadow tint + warm golden highlights) while speaker voiceover runs cleanly underneath (L-cut / J-cut), accented by subtle translucent telemetry callouts and the required `[تصوير توضيحي]` badge.
   - **Hero Speaker:** Subtle `scale(1.00 → 1.05)` push-in + soft vignette + sleek RTL Lower Third.
   - **Editorial Split-Screen (54% Animated Graphic / 46% Speaker):** Speaker inside a rounded glass card (`border-radius: 24px`, subtle rim border) beside live SVG charts or 3D phone mockups.
   - **Full-Screen Motion Infographic:** High-impact Vox-style math proofs, prism diagrams, and gauges.
2. **Physics & Transitions:** Use Remotion `spring({ damping: 16, stiffness: 140, mass: 0.9 })`. Use directional light-sweep wipes, smooth scale match-cuts, and clean 6-frame cross-dissolves—no cheesy spin/star wipes.
3. **Arabic RTL Kinetic Captions:** Bottom-center frosted dark pill (`rgba(9, 21, 17, 0.80)`), max 2 short lines, key numbers & concepts highlighted in brand accent colors (`#22C55E`, `#38BDF8`, `#FBBF24`, `#EF4444`). Keep clear of faces and HUD cards.
4. **Scientific Integrity Badges (Claim-Gating — MANDATORY):**
   - Top-left sleek translucent pill on every chart or B-roll clip:
     - Literature stats (`99.35% → 31.4%`, `40%`): `[دليل من الأدبيات]`
     - Math audit (`0.594 → 0.01`, `50%` bug): `[مثبت حسابياً وبرمجياً]`
     - Phase 1 bench checks: `[تحقق معملي HIL]`
     - Phase 2 metrics (`≥85%`, `≥20%`, 12 weeks): `[أهداف المرحلة الثانية — لم تُقَس حقلياً]`
     - Omni Flash B-roll (`broll_01, 02, 03, 05`): `[تصوير توضيحي — Illustrative Visual]`
     - Omni Flash B-roll (`broll_04`): `[تصوّر ميداني للتثبيت — Field Concept]`

---

## 2. AUDIO MASTERING & SOUND DESIGN PIPELINE (FFmpeg + Remotion Mix)
**Critical Existing Issue:** `v1_s4_peshoy.mp4` averages `-25.3 dB` while `v2_peshoy.mp4` averages `-17.3 dB` (**8.0 dB discrepancy**).

### `scripts/preprocess_media.py` (FFmpeg Pipeline)
1. **Voice Mastering Chain (for EVERY Peshoy & Mahmoud clip):**
   - `highpass=f=80` (remove low rumble)
   - Presence EQ: `equalizer=f=3000:t=q:w=1.5:g=2.5` + gentle warmth `equalizer=f=180:t=q:w=1.2:g=1.2`
   - Studio glue compression: `acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120`
   - Two-pass EBU R128 loudness normalization: **`loudnorm=I=-16:TP=-1.5:LRA=9`**
   - Edge silence trim (preserve `0.25s` natural breath before/after speech; strip dead air `> 0.8s`).
2. **B-Roll Pre-Pass (for all 5 Omni Flash `.mp4` files):**
   - Strip/mute any generated AI audio (`-an`), conform cleanly to `1920x1080 @ 30fps` (`scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30`), and apply subtle cinematic color match (`eq=contrast=1.04:saturation=1.06`) so all 5 clips look shot on the same cinema camera.
3. **Smart Repeat-Trim Toggle on `v1_s4_peshoy.mp4`:**
   - Between `00:05` and `00:22`, Peshoy repeats the exact same point twice. Expose `TRIM_PESHOY_REPEAT = true` in config, masking the edit cleanly under a full-screen `QualityGateHUD` or `broll_04` cutaway so the cut is 100% invisible and saves ~12s for sharper pacing.
4. **Programmatic SFX Layer (`scripts/generate_sfx.py`):**
   - Soft air whoosh (`-18 dB`) on visual transitions.
   - Crisp optical/digital tick (`-16 dB`) on animated numbers (`99.35%`, `31.4%`, `0.594`, `0.01`, `85%`, `20%`).
   - Deep sub-thud / warning pulse (`-15 dB`) on `FALSE ALARM`, `UNPLUGGED`, and `BLUR_DETECTED`.
   - Warm emerald harmonic chime (`-16 dB`) when `0.594` drops to `0.01` and on the final **FarmLens** logo reveal.
5. **Music Bed & Smart Ducking:**
   - Load `media/music/bed.mp3` (with a built-in subtle programmatic ambient documentary pulse fallback if no track is placed yet).
   - Auto-ducking: `-24 dB` under voice, `-15 dB` during logo stingers/breaths, and **HARD MUTE (`0%` volume, 0.35s fade)** during the live **Piper Arabic TTS** voiceover playback in `v2_s4`.

---

## 3. REPO ASSETS TO INTEGRATE DIRECTLY
- **Logo:** `docs/readme-icon.png`
- **Transparent 3x Framed App Mockups:** `presentation/framed/01_splash_discovery_ar_light.png` through `10_settings_voice_fusion_ar_dark.png`
- **Hardware Visuals:** `hardware/pi-cam-case/images/cad-front.jpg`, `cad-side.jpg`, `cad-back.jpg`, `concept-field.jpg`, `concept-on-trunk.jpg`, `pi-cam-case-on-trunk.png`
- **Fonts:** `app/assets/fonts/` (`Cairo`, `Plus Jakarta Sans`)
- **Scientific Reference:** `scientific-foundation/` (exact formulas, tables, claim-gating rules)

---

## 4. COMPLETE SCENE-BY-SCENE CHOREOGRAPHY — VIDEO 1 (`v1`: Scientific Story)

### Scene 1 — `v1_s1` [SLOT: Mahmoud ~27s] + `broll_01` + `broll_02`
*Goal: Hit the heart in 3 seconds, then shock the mind with the lab-to-field collapse.*
- **`0:00 → 0:09` (Emotional Cinematic Opening — `broll_01_farmer_dilemma.mp4`):**
  - Open **full-screen** on `broll_01_farmer_dilemma.mp4` (Egyptian tomato farmer examining a wilted leaf at golden hour) with Mahmoud's voiceover entering immediately.
  - At `0:04`, two minimalist floating glass choice cards drift cleanly near left/right edges synced to his words: **`[يروي زيادة؟ 💧]`** (Blue) vs. **`[يرش مبيد؟ 🧪]`** (Amber).
  - Top-left tiny badge: `[تصوير توضيحي]`.
- **`0:09 → 0:17` (Cut to Mahmoud — Hero Speaker + Team Intro):**
  - Smooth match-cut from farmer's face to Mahmoud smiling confidently into camera (`Hero Speaker` subtle zoom).
  - Animated **FarmLens** badge + sleek RTL Lower Third: `محمود حاتم & بيشوي نسيم | معهد الكوزن المصري الياباني (EJ-KOSEN)`.
- **`0:17 → 0:27` (Data Shock — `broll_02_lab_to_field_collapse.mp4` + Animated Bar Chart Overlay):**
  - Cut full-screen to `broll_02_lab_to_field_collapse.mp4` (sterile white-background lab tomato leaf shattering/morphing into harsh sunlit dusty Egyptian field).
  - Layered cleanly on the right/lower-left with translucent dark glass backing:
    - Floating badge: **`40%`** خسائر المحاصيل عالميًا (FAO).
    - Animated Bar Chart synced to the visual morph:
      - **دقة المعمل (Lab):** climbs to **`99.35%`** (Emerald)
      - **دقة الحقل (Field):** crashes down to **`31.4%`** (Crimson) with delta pill **`-67.95%`** `[دليل من الأدبيات — Mohanty et al.]`.
  - Transition: Directional dark-emerald light sweep directly into Scene 2.

### Scene 2 — `v1_s2_peshoy.mp4` [LIVE FILE: 32.1s] — Why Legacy Systems Fail
- **`0:00 → 0:16` (Merged Signals Defect — Editorial Split-Screen):**
  - Peshoy framed cleanly on the **Right** (RTL anchor); animated causal diagram on the **Left**:
  - `[صورة الورقة 📷]` + `[حساس التربة 🌡️]` collide into a single red warning box `[رقم خطر واحد]` pulsing crimson `مرض + إهلاك تربة ❌`, contrasted with a glowing green reality pill `الحقيقة: نبتة سليمة ✅`.
- **`0:16 → 0:32` (The Silent `50%` Bug — Motion Takeover + PiP):**
  - Peshoy glides into a sleek rounded corner frame; main canvas shows an animated capacitive soil probe cable physically **unplugging** (`⚡ DISCONNECTED`) → legacy terminal flickers and stamps a pulsing red **`50%`** labeled `نتيجة وهمية مضللة!`.
  - Transition: Glitch-to-emerald horizontal wipe into Scene 3.

### Scene 3 — `v1_s3` [SLOT: Mahmoud ~36s] + `broll_03`
*Goal: Deliver the unforgettable `0.594 → 0.01` mathematical mic-drop and the National Geographic root-zone cutaway.*
- **`0:00 → 0:12` (The `0.594` Proof — Centerpiece Motion Graphic):**
  - Split-screen briefly with Mahmoud → rapid zoom into full-screen Vox math card `[مثبت حسابياً]`:
  - Monospace equation types in: `R = 0.6 × c + 0.4 × S`
  - Inputs lock in: `نبتة سليمة = 99%` (`c = 0.99`), `S = 0.0` → Gauge needle shoots past the `0.50` dashed alarm line to **`0.594`** → Crimson flash: **`إنذار كاذب لنبتة سليمة!`**
- **`0:12 → 0:20` (The Evidence Separation Prism & `0.01` Fix):**
  - The red beam strikes an optical emerald **Prism** and refracts into 4 crisp indicator badges (`V`, `W`, `Q`, `A`).
  - Spotlight zooms on **`[V] القلق البصري`**: counter smoothly rolls down from `0.594` → **`0.01`** (Emerald glow + chime: **`-98.3% خفض في الخطر الكاذب`**).
- **`0:20 → 0:30` (Subsurface Root-Zone Magic — `broll_03_root_zone_cross_section.mp4`):**
  - Full-screen cutaway to `broll_03_root_zone_cross_section.mp4` (macro camera diving beneath dry crusted topsoil to reveal shallow probe, deep root-zone probe, and flowing water droplets through an inline flow meter)!
  - Crisp animated technical callout pins track gently onto the scene: `مجس سطحي (قشرة جافة)` · `مجس عميق (منطقة الجذور)` · `عداد تدفق (لتر فعلي)` + top-left `[تصوير توضيحي]`.
- **`0:30 → 0:36` (Living Plant Record & Cost — Split-Screen with Mahmoud):**
  - Back to Mahmoud beside a floating SVG **ArUco marker** timeline (`يوم 1 → 3 → 7`) + two bold glass pills: **`أوفلاين 100%`** | **`التكلفة التقديرية: $50 – $150`**.

### Scene 4 — `v1_s4_peshoy.mp4` [LIVE FILE: 44.9s — Maximum Visual Variety] + `broll_04`
*4 distinct visual beats synchronized to Peshoy's exact timestamps:*
- **Beat 1 (`0:00 → 0:06` — Local Field Node — `broll_04_node_on_tree_field.mp4`):**
  - Open on a 6-second slice of `broll_04_node_on_tree_field.mp4` (FarmLens 3D-printed node mounted on a tree/post overlooking sunny tomato rows) with floating local network badges: `ESP32` ↔ `Local Wi-Fi` ↔ `Raspberry Pi 4` (`صفر إنترنت`) + `[تصوّر ميداني]`.
- **Beat 2 (`0:06 → 0:22` — Quality & Freshness Gate — Split-Screen / Repeat-Trimmed):**
  - Peshoy beside animated **`QualityGateHUD`**: laser scan lines verify `حدة الصورة (Laplacian) ✅` + `حداثة الحساسات (UTC) ✅` → bold stamp locks in: **`ممنوع التخمين — Abstention Over Guessing`**.
- **Beat 3 (`0:22 → 0:33` — Camera Cleaning Alert):**
  - 3D-tilted `presentation/framed/06_camera_live_hud_ar_light.png` glides in with frosted alert banner: `⚠️ عدسة غير واضحة — نظّف الكاميرا وأعد التصوير`.
- **Beat 4 (`0:33 → 0:44` — Sensor Inspection Alert):**
  - Smooth card flip to sensor check alert: `🔧 افحص توصيل حساس التربة` → emerald check `نتيجة واضحة وسليمة`.

### Scene 5 — `v1_s5` [SLOT: Mahmoud ~32s] — Phase 1 HIL, App v0.3.0 & Scientific Integrity
- **`0:00 → 0:10` (Phase 1 HIL Matrix — Split-Screen):**
  - Animated checklist ticks off 3 injected bench faults synced with crisp click SFX `[تحقق معملي HIL]`:
    - `فصل الحساس` → `غير متاح (بلا 50% وهمية) ✅`
    - `تغبيش العدسة` → `امتناع + طلب تنظيف ✅`
    - `نبتة سليمة 99%` → `V = 0.01 (بلا إنذار) ✅`
- **`0:10 → 0:19` (App v0.3.0 3D Floating Showcase):**
  - Full-screen dark emerald stage featuring 3D-tilted floating mockups (`03_dashboard_healthy_ar_light.png`, `04_dashboard_blight_alert_voiceover_ar_dark.png`, `05_dashboard_water_stress_en_light.png`) with glowing emerald soundwave badge **`Piper TTS · صوت عربي أوفلاين`** and shield pill **`إرشادي فقط — Advisory Only`**.
- **`0:19 → 0:32` (Phase 2 Targets — Integrity Spotlight):**
  - Cut back briefly to Mahmoud on *"وبكل شفافية علمية..."* (builds deep human trust!), then split/expand into Amber-bordered scientific dashboard `[أهداف المرحلة الثانية — لم تُقَس حقلياً بعد]` with two radial SVG gauges sweeping smoothly to:
    - **`≥ 85%`** حساسية كشف الأمراض
    - **`≥ 20%`** خفض الإنذارات الكاذبة
    - Bottom timeline bar: `12 أسبوع | 5 نماذج مقارنة (A, B, C, D, D−) | تقسيم خالٍ من التسريب`.

### Scene 6 — `v1_s6_peshoy.mp4` [LIVE FILE: 10.7s] — Core Philosophy Anchor
- Hero Peshoy with dark cinematic bottom gradient; 3 large kinetic pillars lock in sequentially across the lower frame:
  1. `0:01` **إيه اللي شايفه** (`V / W`)
  2. `0:03` **إيه اللي مش متأكد منه** (`Q`)
  3. `0:05` **إيه الخطوة الجاية** (`A`)
  4. `0:07` Glowing emerald sweep bar: **`4 أدلة · قرار واحد`**

### Scene 7 — `v1_s7` [SLOT: Mahmoud ~5s] + `broll_05` + Brand Stinger (~8s total)
- Mahmoud delivers *"قرار واحد صادق…"* for 2.5s → seamless cinematic cross-dissolve into **`broll_05_farmer_relief_voiceover.mp4`** (the Egyptian farmer smiling with relief at his phone as the camera cranes up over lush green tomato rows in warm sunset light, `[تصوير توضيحي]`) while Mahmoud finishes *"يحمي المحصول، يصون الميه، ويحفظ تعب المزارع. شكرًا لحضراتكم."*
- Final 3s: Elegant fade into deep emerald **Brand Stinger** — glowing `docs/readme-icon.png` + **`FarmLens`** + **`أربعة أدلة. قرار واحد صادق.`** + `EJ-KOSEN · Regeneron ISEF`.

---

## 5. COMPLETE SCENE-BY-SCENE CHOREOGRAPHY — VIDEO 2 (`v2`: Live Prototype & Fault Demo)

### Scene 1 — `v2_s1` [SLOT: Mahmoud ~16s] — Hardware Tour Intro
- Opening sleek title bar: **`FarmLens v0.3.0 — العرض العملي وحقن الأعطال`**.
- Full-frame Mahmoud beside the real prototype; clean edge HUD callout pills animate in without covering the hardware: **`100% Offline Hotspot`** · **`3.3V – 5V DC (جهد آمن)`** · **`CAD v004 PETG Case`** (brief 3s corner card showing `hardware/pi-cam-case/images/cad-front.jpg`).

### Scene 2 — `v2_peshoy.mp4` [LIVE FILE: 32.3s] + `broll_04`
- **`0:00 → 0:10`:** Split-screen Peshoy + animated leaf-monitoring scanline graphic (`رصد الأمراض الحيوية على الورقة`).
- **`0:10 → 0:18`:** Signal flow overlay: `Pi Camera` → `Raspberry Pi 4` → `Flutter App` (local Wi-Fi pulse).
- **`0:18 → 0:32` (Cinematic Field Payoff — Full 10s `broll_04_node_on_tree_field.mp4`):**
  - While Peshoy describes mounting the camera high on a tree or post in the field, transition smoothly into the full 10-second **`broll_04_node_on_tree_field.mp4`** (`[تصوّر ميداني للتثبيت]`) with Peshoy in a sleek rounded corner PiP for the final 4 seconds! Turns a static explanation into a Hollywood product reveal.

### Scene 3 — `v2_s3` [SLOT: Mahmoud ~40s] + `broll_03` Cutaway + LIVE Fault HUD
- **`0:00 → 0:07` (Two-Depth & Flow Cutaway):** Cut briefly (4–5s slice of `broll_03_root_zone_cross_section.mp4`, `[تصوير توضيحي]`) right when Mahmoud mentions *"رطوبة التربة على عمقين — سطحي وعميق — مع عداد تدفق فعلي"*, then return immediately to Mahmoud's close-up on the real ESP32 & Pi!
- **`0:07 → 0:15`:** Mahmoud introduces the live fault test (*"هو بيتصرف إزاي وقت العطل؟ تعالوا نجرب لايف!"*).
- **`0:15 → 0:27` (LIVE FAULT #1 — Lens Blur):** Keep Mahmoud's live hands & screen 100% visible! Trigger sharp top-right **HUD Telemetry Alert**: amber/red frame accent + `LIVE FAULT #1: BLUR_DETECTED` → `Quality Gate: BLOCKED` → `النظام امتنع عن التخمين!`.
- **`0:27 → 0:40` (LIVE FAULT #2 — Soil Probe Unplugged):** Trigger top-right **HUD Telemetry Alert #2**: `LIVE FAULT #2: PROBE_UNPLUGGED` → crossed-out `~~50%~~` → blue/amber pill **`W: غير متاح (UNAVAILABLE)`** + green pill **`V: الكاميرا مستمرة ✅`**.

### Scene 4 — `v2_s4` [SLOT: Mahmoud ~41s] + `broll_05` Closing
- **`0:00 → 0:20` (App v0.3.0 Tour):** Support Mahmoud's live phone footage OR sleek 3D carousel of `presentation/framed/02`, `03`, `06`, `09` with crisp feature callouts (`اكتشاف تلقائي` · `عربي / إنجليزي` · `فحص فوري` · `أعلى 3 توقعات`).
- **`0:20 → 0:31` (Piper Arabic TTS Spotlight):**
  - Background music **HARD MUTES (`0%`)**.
  - A gorgeous live-animated **Emerald Waveform Visualizer** runs along the bottom bar labeled **`Piper TTS · صوت عربي أوفلاين من العقدة`** so judges both hear and visually register the offline voiceover.
- **`0:31 → 0:41` (Transparency & Emotional Finish):**
  - Highlight provenance pill **`[حقيقي / محاكاة]`** + **`[إرشادي فقط]`** → final 4s cross-dissolve to the uplifting crane-up finale of **`broll_05_farmer_relief_voiceover.mp4`** (`[تصوير توضيحي]`) → crisp **FarmLens** closing stinger.

---

## 6. DIRECTORY ARCHITECTURE TO BUILD NOW (`video-studio/`)
```text
video-studio/
├── package.json                       # Remotion 4 + React + TypeScript
├── scripts/
│   ├── preprocess_media.py            # FFmpeg voice mastering (-16 LUFS) + B-roll 1080p/30fps mute/grade + manifest.json
│   ├── generate_sfx.py                # Clean programmatic WAV SFX (whoosh, tick, warning, emerald chime, ambient fallback)
│   └── render_all.sh                  # Single-command full build: preprocess -> render v1 & v2
├── media/
│   ├── raw/peshoy/                    # Existing 4 Peshoy clips
│   ├── raw/mahmoud/                   # DROP-IN: v1_s1.mp4, v1_s3.mp4, v1_s5.mp4, v1_s7.mp4, v2_s1.mp4, v2_s3.mp4, v2_s4.mp4
│   ├── raw/broll/                     # DROP-IN: broll_01..broll_05 .mp4 (Omni Flash 10s clips)
│   ├── music/                         # Optional bed.mp3 (auto-fallback if empty)
│   └── processed/                     # Auto-generated normalized assets + manifest.json
├── src/
│   ├── theme.ts                       # Exact FarmLens tokens, Cairo/Jakarta font loaders, springs
│   ├── manifest.ts                    # Reads processed/manifest.json; graceful defaults for any missing drop-in slot
│   ├── components/
│   │   ├── SpeakerFrame.tsx           # Hero push-in, Glass Split-Screen, PiP, and smart Placeholder UI
│   │   ├── CinematicBrollLayer.tsx    # Full-screen Omni Flash B-roll wrapper + color match + mandatory [تصوير توضيحي] badge + fallback
│   │   ├── KineticCaption.tsx         # RTL Arabic subtitle pill with brand-colored keywords
│   │   ├── LowerThird.tsx             # Sleek RTL Lower Third & Claim-Gating Status Pill
│   │   ├── LabToFieldChart.tsx        # Animated 99.35% -> 31.4% collapse chart
│   │   ├── MathProof0594.tsx          # Animated R = 0.6c + 0.4S -> 0.594 vs V = 0.01 gauge
│   │   ├── EvidencePrism.tsx          # Optical 4-indicator V/W/Q/A split & ArUco timeline
│   │   ├── QualityGateHUD.tsx         # Laplacian + UTC freshness scanner & abstention stamp
│   │   ├── PhoneShowcase3D.tsx        # 3D floating mockups using presentation/framed/*.png
│   │   ├── Phase2Gauges.tsx           # Radial SVG gauges (>=85%, >=20%) + 12-week timeline
│   │   ├── FaultAlertHUD.tsx          # Live fault injection telemetry HUDs for v2
│   │   ├── VoiceWaveform.tsx          # Piper TTS live emerald audio visualizer
│   │   └── BrandStinger.tsx           # Intro/Outro FarmLens emerald logo animation
│   ├── compositions/
│   │   ├── Video1Scientific.tsx       # Full v1 timeline (Scenes 1–7 + B-roll 01, 02, 03, 04, 05)
│   │   └── Video2Demo.tsx             # Full v2 timeline (Scenes 1–4 + B-roll 03, 04, 05)
│   └── Root.tsx                       # Registers Video1Scientific, Video2Demo + individual scene previews
```

---

## 7. IMMEDIATE EXECUTION CHECKLIST FOR ANTIGRAVITY
1. Locate Peshoy's 4 existing `.mp4` files and confirm exact paths to `app/assets/fonts/`, `docs/readme-icon.png`, `presentation/framed/`, and `hardware/pi-cam-case/images/`.
2. Scaffold `video-studio/`, install Remotion 4 + dependencies, and build `scripts/preprocess_media.py`, `scripts/generate_sfx.py`, and `scripts/render_all.sh`.
3. Run FFmpeg pre-processing on Peshoy's 4 clips (`loudnorm -16 LUFS`) and verify `media/processed/manifest.json`.
4. Implement all custom motion components + `CinematicBrollLayer.tsx` (with built-in fallback for missing Omni Flash clips and real `concept-on-trunk.jpg` fallback for `broll_04`).
5. Render **preview videos** (`out/v1_preview.mp4` and `out/v2_preview.mp4`) + **4 keyframe PNG stills** (`0.594` proof, `EvidencePrism`, `PhoneShowcase3D`, `Phase2Gauges`) for instant visual inspection.
6. Verify zero Arabic RTL text clipping, zero audio clipping, smooth 30fps playback, and print the exact 1-line command Mahmoud runs once his 7 speaker clips and 5 Omni Flash clips are dropped into `media/raw/mahmoud/` and `media/raw/broll/`.
