# FarmLens — Antigravity Setup

This folder is read automatically by Google Antigravity. Antigravity defaults to
`.agents/`; the legacy `.agent -> .agents` symlink is kept for older versions.

## What is installed

| Skill | Purpose |
|---|---|
| `ui-ux-pro-max` | Design intelligence: styles, palettes, typography, UX rules, local search scripts |
| `verification-before-completion` | Blocks "done" claims without fresh test evidence |
| `systematic-debugging` | Root-cause-first debugging protocol (from `obra/superpowers`) |
| `flutter-production-rtl` | Provider/go_router guardrails, RTL/directional layout, Cairo/Jakarta, overflow prevention |
| `tflite-opencv-edge` | RGB/BGR contract, TFLite quantization, OpenCV heuristic, tflite→heuristic→mock fallback |
| `arabic-tts-normalizer` | Arabic number/percent/disease normalization + offline Piper → assets → flutter_tts cascade |

Rules: `.agents/rules/farmlens.md` (`always_on`, ~4 KB).

Start a **new Antigravity conversation** after this setup so the new rules and
skills are discovered. In the IDE, `Customizations → Installed → Skills & Rules`
should list them, and `/ui-ux-pro-max` should autocomplete.

## Local toolchain (this machine)

| Tool | Version | Notes |
|---|---|---|
| Flutter | 3.38.10 (stable) | `/home/mahmoud/flutter`; Dart 3.10.9 |
| JDK | Temurin 21.0.13.1 | set via `flutter config --jdk-dir`; required by Gradle 8.12 |
| Android SDK | API 36 / build-tools 36.1.0-rc1 | all licenses accepted |
| Python | 3.12.16 | `node/rpi/.venv` (uv-managed) |
| PlatformIO | 6.2.0 | `pio` on PATH |
| Piper | 1.9.1 | voice at `~/.local/share/piper-voices/ar_JO/kareem/medium/` |

Bundled fonts: `app/assets/fonts/` (Cairo + Plus Jakarta Sans, static
Regular/SemiBold/Bold, OFL licenses) and already registered in `pubspec.yaml`.

Gradle memory is capped at `-Xmx2G` in `app/android/gradle.properties` because
this machine has ~6 GB RAM. Do not raise it to 8G: the kernel already OOM-killed
a daemon at `-Xmx2G` while Chrome was open. The file also pins one worker,
disables parallel builds/file-watching, and runs Kotlin in-process. For a quick
smoke build use `flutter build apk --debug --target-platform android-arm64`.

## Verification commands (must stay green)

```bash
cd node/rpi && .venv/bin/python -m pytest          # 65 passed
cd app && flutter analyze && flutter test          # no issues, 62 passed
cd node/firmware && pio test -e native             # 7 passed
cd app && flutter build apk --debug                # build smoke test
```

Branch: `feat/bilingual-ui-ai-voiceover`. Never work on `main`.
