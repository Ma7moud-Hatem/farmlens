import rawManifest from "../../media/processed/manifest.json";

export interface ClipManifestEntry {
  exists: boolean;
  durationSec: number;
  durationFrames: number;
  file: string;
  rawExpected?: string;
  measuredLufs: number | null;
  audioWav?: string;
  repeatTrimmed?: boolean;
  cutRange?: [number, number];
}

export interface StudioManifest {
  fps: number;
  width: number;
  height: number;
  trimPeshoyRepeat: boolean;
  clips: Record<string, ClipManifestEntry>;
  musicBed: string | null;
}

export const manifest = rawManifest as StudioManifest;
export const FPS = manifest.fps || 30;

export function getClip(id: string): ClipManifestEntry {
  const entry = manifest.clips[id];
  if (!entry) {
    return {
      exists: false,
      durationSec: 10,
      durationFrames: 300,
      file: `media/processed/${id}.mp4`,
      measuredLufs: null,
    };
  }
  return entry;
}

export function secToFrames(sec: number): number {
  return Math.round(sec * FPS);
}
