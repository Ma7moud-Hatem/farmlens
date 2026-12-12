#!/usr/bin/env python3
"""
FarmLens Broadcast Audio Mastering & Media Conforming Pipeline
Implements EBU R128 two-pass loudnorm (-16 LUFS), 30fps CFR conform,
48 kHz audio lock, optional Peshoy repeat trim, Omni Flash B-roll conform,
and manifest.json generation for Remotion.
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

# Toggle to invisibly excise Peshoy's duplicated sentence in v1_s4_peshoy.mp4 (0:05–0:22)
TRIM_PESHOY_REPEAT = True

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "media" / "raw"
PROCESSED_DIR = ROOT / "media" / "processed"
MUSIC_DIR = ROOT / "media" / "music"

SPEAKER_CLIPS: dict[str, dict[str, Any]] = {
    # Peshoy's 4 clips
    "v1_s2_peshoy": {"folder": "peshoy", "filename": "v1_s2_peshoy.mp4", "defaultSec": 32.1},
    "v1_s4_peshoy": {"folder": "peshoy", "filename": "v1_s4_peshoy.mp4", "defaultSec": 44.9},
    "v1_s6_peshoy": {"folder": "peshoy", "filename": "v1_s6_peshoy.mp4", "defaultSec": 10.7},
    "v2_peshoy": {"folder": "peshoy", "filename": "v2_peshoy.mp4", "defaultSec": 32.3},
    # Mahmoud's 7 clips
    "v1_s1": {"folder": "mahmoud", "filename": "v1_s1.mp4", "defaultSec": 27.0},
    "v1_s3": {"folder": "mahmoud", "filename": "v1_s3.mp4", "defaultSec": 36.0},
    "v1_s5": {"folder": "mahmoud", "filename": "v1_s5.mp4", "defaultSec": 32.0},
    "v1_s7": {"folder": "mahmoud", "filename": "v1_s7.mp4", "defaultSec": 5.5},
    "v2_s1": {"folder": "mahmoud", "filename": "v2_s1.mp4", "defaultSec": 16.0},
    "v2_s3": {"folder": "mahmoud", "filename": "v2_s3.mp4", "defaultSec": 40.0},
    "v2_s4": {"folder": "mahmoud", "filename": "v2_s4.mp4", "defaultSec": 41.0},
}

BROLL_CLIPS: dict[str, dict[str, Any]] = {
    "broll_01_farmer_dilemma": {"filename": "broll_01_farmer_dilemma.mp4", "defaultSec": 10.0},
    "broll_02_lab_to_field_collapse": {"filename": "broll_02_lab_to_field_collapse.mp4", "defaultSec": 10.0},
    "broll_03_root_zone_cross_section": {"filename": "broll_03_root_zone_cross_section.mp4", "defaultSec": 10.0},
    "broll_04_node_on_tree_field": {"filename": "broll_04_node_on_tree_field.mp4", "defaultSec": 10.0},
    "broll_05_farmer_relief_voiceover": {"filename": "broll_05_farmer_relief_voiceover.mp4", "defaultSec": 10.0},
}

BASE_AUDIO_CHAIN = (
    "highpass=f=80,"
    "equalizer=f=180:t=q:w=1.2:g=1.2,"
    "equalizer=f=3000:t=q:w=1.5:g=2.5,"
    "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120"
)


def run_cmd(cmd: list[str], capture: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(cmd, text=True, capture_output=capture, check=False)


def probe_duration(path: Path) -> float:
    res = run_cmd([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(path),
    ])
    try:
        return round(float(res.stdout.strip()), 3)
    except ValueError:
        return 0.0


def measure_loudnorm(path: Path) -> dict[str, Any]:
    af = f"{BASE_AUDIO_CHAIN},loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json"
    res = run_cmd(["ffmpeg", "-i", str(path), "-vn", "-af", af, "-f", "null", "-"])
    stderr = res.stderr or ""
    match = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", stderr, re.DOTALL)
    if not match:
        return {
            "input_i": "-18.0",
            "input_tp": "-2.0",
            "input_lra": "6.0",
            "input_thresh": "-28.0",
        }
    return json.loads(match.group(0))


def detect_repeat_cut_points(path: Path) -> tuple[float, float]:
    """Find clean silence boundaries around the repeated clause (0:11–0:22) in v1_s4_peshoy."""
    res = run_cmd([
        "ffmpeg", "-i", str(path), "-vn",
        "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-",
    ])
    silences: list[tuple[float, float]] = []
    current_start: float | None = None
    for line in (res.stderr or "").splitlines():
        m_start = re.search(r"silence_start:\s*([0-9.]+)", line)
        m_end = re.search(r"silence_end:\s*([0-9.]+)", line)
        if m_start:
            current_start = float(m_start.group(1))
        elif m_end and current_start is not None:
            silences.append((current_start, float(m_end.group(1))))
            current_start = None

    # Default cut removes the repeated second phrasing (~11.5s to ~22.0s), keeping first statement intact
    cut_start = 11.5
    cut_end = 22.0
    for s, e in silences:
        mid = (s + e) / 2.0
        if 10.0 <= mid <= 13.5:
            cut_start = round(mid, 3)
            break
    for s, e in silences:
        mid = (s + e) / 2.0
        if 20.5 <= mid <= 23.0:
            cut_end = round(mid, 3)
            break
    return cut_start, cut_end


def master_speaker_clip(clip_id: str, raw_path: Path, out_path: Path) -> dict[str, Any]:
    print(f"[master] Processing speaker clip: {clip_id} ({raw_path.name})")
    stats = measure_loudnorm(raw_path)
    mi = stats.get("input_i", "-18.0")
    mtp = stats.get("input_tp", "-2.0")
    mlra = stats.get("input_lra", "6.0")
    mth = stats.get("input_thresh", "-28.0")

    af = (
        f"{BASE_AUDIO_CHAIN},"
        f"loudnorm=I=-16:TP=-1.5:LRA=9:"
        f"measured_I={mi}:measured_TP={mtp}:measured_LRA={mlra}:measured_thresh={mth}:linear=true"
    )

    extra_info: dict[str, Any] = {}
    if clip_id == "v1_s4_peshoy" and TRIM_PESHOY_REPEAT:
        cut_start, cut_end = detect_repeat_cut_points(raw_path)
        if cut_end > cut_start + 1.0:
            print(f"[trim] Excising repeat in {clip_id}: {cut_start:.2f}s -> {cut_end:.2f}s (30ms crossfade)")
            fc = (
                f"[0:v]fps=30,format=yuv420p,split=2[v1][v2];"
                f"[v1]trim=0:{cut_start},setpts=PTS-STARTPTS[vt1];"
                f"[v2]trim=start={cut_end},setpts=PTS-STARTPTS[vt2];"
                f"[vt1][vt2]concat=n=2:v=1:a=0[vout];"
                f"[0:a]{af},asplit=2[a1][a2];"
                f"[a1]atrim=0:{cut_start},asetpts=PTS-STARTPTS[at1];"
                f"[a2]atrim=start={cut_end},asetpts=PTS-STARTPTS[at2];"
                f"[at1][at2]acrossfade=d=0.03:c1=tri:c2=tri[aout]"
            )
            cmd = [
                "ffmpeg", "-y", "-i", str(raw_path),
                "-filter_complex", fc,
                "-map", "[vout]", "-map", "[aout]",
                "-c:v", "libx264", "-crf", "16", "-preset", "fast",
                "-c:a", "aac", "-ar", "48000", "-b:a", "192k",
                str(out_path),
            ]
            res = run_cmd(cmd)
            if res.returncode == 0:
                extra_info["repeatTrimmed"] = True
                extra_info["cutRange"] = [cut_start, cut_end]
            else:
                print(f"[warn] Repeat trim failed for {clip_id}, falling back to untrimmed:\n{res.stderr}")
                extra_info["repeatTrimmed"] = False
        else:
            extra_info["repeatTrimmed"] = False

    if not out_path.exists() or (clip_id == "v1_s4_peshoy" and TRIM_PESHOY_REPEAT and not extra_info.get("repeatTrimmed")):
        cmd = [
            "ffmpeg", "-y", "-i", str(raw_path),
            "-vf", "fps=30,format=yuv420p",
            "-af", af,
            "-c:v", "libx264", "-crf", "16", "-preset", "fast",
            "-c:a", "aac", "-ar", "48000", "-b:a", "192k",
            str(out_path),
        ]
        res = run_cmd(cmd)
        if res.returncode != 0:
            raise RuntimeError(f"FFmpeg failed for {clip_id}:\n{res.stderr}")

    post_stats = measure_loudnorm(out_path)
    dur = probe_duration(out_path)
    entry: dict[str, Any] = {
        "exists": True,
        "durationSec": dur,
        "durationFrames": max(1, round(dur * 30)),
        "file": f"media/processed/{out_path.name}",
        "measuredLufs": float(post_stats.get("input_i", -16.0)),
        **extra_info,
    }

    if clip_id == "v2_s4":
        wav_path = PROCESSED_DIR / "v2_s4_audio.wav"
        wav_res = run_cmd([
            "ffmpeg", "-y", "-i", str(out_path),
            "-vn", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le",
            str(wav_path),
        ])
        if wav_res.returncode == 0:
            entry["audioWav"] = f"media/processed/{wav_path.name}"

    return entry


def conform_broll_clip(clip_id: str, raw_path: Path, out_path: Path) -> dict[str, Any]:
    print(f"[broll] Conforming {clip_id} ({raw_path.name}) to 1920x1080 @ 30fps silent")
    vf = (
        "scale=1920:1080:force_original_aspect_ratio=increase,"
        "crop=1920:1080,fps=30,eq=contrast=1.04:saturation=1.05,format=yuv420p"
    )
    res = run_cmd([
        "ffmpeg", "-y", "-i", str(raw_path), "-an",
        "-vf", vf,
        "-c:v", "libx264", "-crf", "16", "-preset", "fast",
        str(out_path),
    ])
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg failed for {clip_id}:\n{res.stderr}")
    dur = probe_duration(out_path)
    return {
        "exists": True,
        "durationSec": dur,
        "durationFrames": max(1, round(dur * 30)),
        "file": f"media/processed/{out_path.name}",
        "measuredLufs": None,
    }


def main() -> int:
    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
    manifest: dict[str, Any] = {
        "fps": 30,
        "width": 1920,
        "height": 1080,
        "trimPeshoyRepeat": TRIM_PESHOY_REPEAT,
        "clips": {},
        "musicBed": None,
    }

    for clip_id, meta in SPEAKER_CLIPS.items():
        raw_path = RAW_DIR / meta["folder"] / meta["filename"]
        out_path = PROCESSED_DIR / meta["filename"]
        if raw_path.exists():
            manifest["clips"][clip_id] = master_speaker_clip(clip_id, raw_path, out_path)
        else:
            default_sec = float(meta["defaultSec"])
            manifest["clips"][clip_id] = {
                "exists": False,
                "durationSec": default_sec,
                "durationFrames": round(default_sec * 30),
                "file": f"media/processed/{meta['filename']}",
                "rawExpected": f"media/raw/{meta['folder']}/{meta['filename']}",
                "measuredLufs": None,
            }

    for clip_id, meta in BROLL_CLIPS.items():
        raw_path = RAW_DIR / "broll" / meta["filename"]
        out_path = PROCESSED_DIR / meta["filename"]
        if raw_path.exists():
            manifest["clips"][clip_id] = conform_broll_clip(clip_id, raw_path, out_path)
        else:
            default_sec = float(meta["defaultSec"])
            manifest["clips"][clip_id] = {
                "exists": False,
                "durationSec": default_sec,
                "durationFrames": round(default_sec * 30),
                "file": f"media/processed/{meta['filename']}",
                "rawExpected": f"media/raw/broll/{meta['filename']}",
                "measuredLufs": None,
            }

    # Optional custom music bed in media/music/bed.mp3 or .wav
    for ext in ("mp3", "wav", "m4a"):
        cand = MUSIC_DIR / f"bed.{ext}"
        if cand.exists():
            out_music = PROCESSED_DIR / "music_bed.wav"
            run_cmd([
                "ffmpeg", "-y", "-i", str(cand),
                "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
                str(out_music),
            ])
            manifest["musicBed"] = "media/processed/music_bed.wav"
            break

    manifest_path = PROCESSED_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    present = sum(1 for c in manifest["clips"].values() if c["exists"])
    total = len(manifest["clips"])
    print(f"[manifest] Wrote {manifest_path} ({present}/{total} clips present)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
