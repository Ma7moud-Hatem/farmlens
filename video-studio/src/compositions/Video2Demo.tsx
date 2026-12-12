import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BrandStinger,
  CinematicBrollLayer,
  ClaimBadge,
  KineticCaption,
  LowerThird,
  SpeakerFrame,
} from "../components/CinemaUI";
import {
  BgMesh,
  BiDi,
  Camera25D,
  Entrance,
  Grade,
  KenBurns,
  ProceduralGrain,
  Vignette,
} from "../components/FilmStack";
import {
  AudioReactiveWaveform,
  FaultInjectionHUD,
  SpecularPhoneStage,
} from "../components/SetPieces";
import { getClip, manifest, secToFrames } from "../data/manifest";
import { theme } from "../theme";

export function getVideo2DurationFrames(): number {
  const s1 = getClip("v2_s1").durationFrames;
  const s2 = getClip("v2_peshoy").durationFrames;
  const s3 = getClip("v2_s3").durationFrames;
  const s4 = getClip("v2_s4").durationFrames;
  const stinger = secToFrames(3.0);
  return s1 + s2 + s3 + s4 + stinger - 18;
}

const SceneWrapper: React.FC<{
  accent?: string;
  children: React.ReactNode;
}> = ({ accent = theme.colors.emerald, children }) => (
  <AbsoluteFill>
    <BgMesh accent={accent} />
    {children}
    <Grade tint={accent} strength={0.14} />
    <ProceduralGrain opacity={0.035} />
    <Vignette />
  </AbsoluteFill>
);

const V2Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const f10 = secToFrames(10);
  const f13 = secToFrames(13);

  return (
    <SceneWrapper accent={theme.colors.emerald}>
      <SpeakerFrame
        clipId="v2_s1"
        title="محمود حاتم — افتتاحية الديمو وجولة العتاد"
        beatNote="العرض العملي لـ FarmLens v0.3.0 — نظام حافة 3.3 إلى 5 فولت أوفلاين 100%"
        mode="hero"
      />

      {/* Opening title bar */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: theme.safeZone.y,
          left: theme.safeZone.x,
          right: theme.safeZone.x,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 35,
        }}
      >
        <Entrance delay={4}>
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 16,
              backgroundColor: "rgba(5, 12, 9, 0.84)",
              border: `1px solid ${theme.colors.emeraldGlow}66`,
              fontFamily: theme.fonts.arabic,
              fontSize: 24,
              fontWeight: 700,
              color: theme.colors.text,
            }}
          >
            <BiDi mono>FarmLens v0.3.0</BiDi> — العرض العملي وحقن الأعطال
          </div>
        </Entrance>

        <div style={{ display: "flex", gap: 12 }}>
          {["100% Offline Hotspot", "3.3V–5V DC آمن", "CAD v004 PETG"].map(
            (tag, i) => (
              <Entrance key={tag} delay={12 + i * 6}>
                <div
                  style={{
                    padding: "10px 16px",
                    borderRadius: 999,
                    backgroundColor: "rgba(5, 12, 9, 0.82)",
                    border: `1px solid ${theme.colors.glassBorder}`,
                    fontFamily: theme.fonts.mono,
                    fontSize: 16,
                    color: theme.colors.emeraldGlow,
                  }}
                >
                  <BiDi mono>{tag}</BiDi>
                </div>
              </Entrance>
            )
          )}
        </div>
      </div>

      {/* 3s corner Ken Burns inset of official 3D enclosure */}
      {frame >= f10 && frame <= f13 ? (
        <div
          style={{
            position: "absolute",
            bottom: 145,
            left: theme.safeZone.x,
            width: 340,
            height: 220,
            borderRadius: 20,
            overflow: "hidden",
            backgroundColor: "rgba(247, 250, 248, 0.94)",
            border: `1.5px solid ${theme.colors.emeraldGlow}66`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.65)",
            zIndex: 35,
          }}
        >
          <Sequence from={f10} durationInFrames={f13 - f10}>
            <KenBurns src="assets/hardware/project-enclosure-3d.png" scaleFrom={1.0} scaleTo={1.08} />
          </Sequence>
        </div>
      ) : null}

      <LowerThird
        name="محمود حاتم"
        role="العرض الحي للعتاد — Node + ESP32 + Mobile App"
        startFrame={10}
        durationFrames={120}
      />

      <KineticCaption clipId="v2_s1" />
    </SceneWrapper>
  );
};

const V2Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const f18 = secToFrames(18);
  const f28 = secToFrames(28);

  return (
    <SceneWrapper accent={frame >= f18 ? theme.colors.water : theme.colors.emerald}>
      <SpeakerFrame
        clipId="v2_peshoy"
        title="بيشوي نسيم — الكاميرا في الحقل"
        beatNote="كاميرا مراقبة الأمراض + التثبيت على أعلى عمود أو شجرة في الحقل"
        mode={
          frame < f18
            ? "split-right"
            : frame >= f28
            ? "pip-bottom-right"
            : "hidden-audio-only"
        }
      />

      {frame < f18 ? (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 120,
            left: theme.safeZone.x,
            width: "46%",
            zIndex: 25,
          }}
        >
          <Entrance delay={6}>
            <div
              style={{
                backgroundColor: "rgba(5, 12, 9, 0.86)",
                border: `1px solid ${theme.colors.emeraldGlow}55`,
                borderRadius: 24,
                padding: "30px 34px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.arabic,
                  fontSize: 28,
                  fontWeight: 700,
                  color: theme.colors.text,
                }}
              >
                مسار الإشارة المحلي المباشر
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                  fontFamily: theme.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: theme.colors.emeraldGlow,
                }}
              >
                <BiDi mono>Pi Camera</BiDi>
                <span>→</span>
                <BiDi mono>Raspberry Pi 4</BiDi>
                <span>→</span>
                <BiDi mono>Flutter App</BiDi>
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.arabic,
                  fontSize: 22,
                  color: theme.colors.textMuted,
                }}
              >
                نقل لاسلكي محلي مباشر بدون أي خوادم خارجية
              </div>
            </div>
          </Entrance>
        </div>
      ) : (
        <Sequence from={f18}>
          <CinematicBrollLayer
            brollId="broll_04_node_on_tree_field"
            title="التثبيت في الحقل على عمود أو شجرة"
            beatNote="تصوّر ميداني للتثبيت في أعلى نقطة بالمحصول"
          />
          <ClaimBadge kind="field_concept" position="top-left" />
        </Sequence>
      )}

      <KineticCaption clipId="v2_peshoy" />
    </SceneWrapper>
  );
};

const V2Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const f5 = secToFrames(5);
  const f15 = secToFrames(15);
  const f27 = secToFrames(27);

  return (
    <SceneWrapper
      accent={
        frame >= f27
          ? theme.colors.crimson
          : frame >= f15
          ? theme.colors.amber
          : theme.colors.water
      }
    >
      <SpeakerFrame
        clipId="v2_s3"
        title="محمود حاتم — الـ ESP32 وحقن الأعطال لايف"
        beatNote="تغطية العدسة (BLUR_DETECTED) ثم فصل حساس التربة (PROBE_UNPLUGGED)"
        mode={frame < f5 ? "hidden-audio-only" : "hero"}
      />

      {frame < f5 ? (
        <>
          <CinematicBrollLayer
            brollId="broll_03_root_zone_cross_section"
            title="مجسين على عمقين + عداد تدفق فعلي"
            beatNote="لقطة مقطعية لمنطقة الجذور"
          />
          <ClaimBadge kind="broll" position="top-left" />
        </>
      ) : null}

      {frame >= f15 && frame < f27 ? (
        <Sequence from={f15}>
          <FaultInjectionHUD mode="blur" />
          <Audio src={staticFile("sfx/alarm_pulse.wav")} volume={0.55} />
        </Sequence>
      ) : null}

      {frame >= f27 ? (
        <Sequence from={f27}>
          <FaultInjectionHUD mode="unplugged" />
          <Audio src={staticFile("sfx/alarm_pulse.wav")} volume={0.6} />
        </Sequence>
      ) : null}

      <KineticCaption clipId="v2_s3" />
    </SceneWrapper>
  );
};

const V2Scene4AndStinger: React.FC = () => {
  const frame = useCurrentFrame();
  const s4Frames = getClip("v2_s4").durationFrames;
  const f20 = secToFrames(20);
  const f31 = secToFrames(31);
  const f37 = secToFrames(37);
  const v2s4Wav = getClip("v2_s4").audioWav;

  return (
    <SceneWrapper accent={theme.colors.emerald}>
      <SpeakerFrame
        clipId="v2_s4"
        title="محمود حاتم — جولة تطبيق FarmLens v0.3.0 وصوت Piper TTS"
        beatNote="اكتشاف تلقائي · عربي/إنجليزي · تشغيل صوت Piper TTS بدون كلام لمدة 4-5 ثوانٍ"
        mode={frame < f20 ? "split-right" : frame < f37 ? "hero" : "hidden-audio-only"}
      />

      {frame < f20 ? (
        <Camera25D zoomFrom={0.98} zoomTo={1.03}>
          <div
            style={{
              position: "absolute",
              top: 90,
              bottom: 130,
              left: theme.safeZone.x,
              width: "46%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 24,
              zIndex: 20,
            }}
          >
            <SpecularPhoneStage
              src="assets/framed/03_dashboard_healthy_ar_light.png"
              rotateY={-10}
              height={520}
            />
            <SpecularPhoneStage
              src="assets/framed/09_log_detail_top3_ar_light.png"
              rotateY={8}
              delay={10}
              height={520}
            />
          </div>
        </Camera25D>
      ) : null}

      {frame >= f20 && frame < f31 ? (
        <Sequence from={f20}>
          <div
            style={{
              position: "absolute",
              bottom: 204,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              zIndex: 40,
            }}
          >
            <AudioReactiveWaveform audioSrc={v2s4Wav} />
          </div>
        </Sequence>
      ) : null}

      {frame >= f31 && frame < f37 ? (
        <>
          <ClaimBadge kind="advisory" extra="حقيقي / محاكاة" position="top-left" />
        </>
      ) : null}

      {frame >= f37 && frame < s4Frames ? (
        <>
          <CinematicBrollLayer
            brollId="broll_05_farmer_relief_voiceover"
            title="ذكاء أمين في جيب كل مزارع"
            beatNote="لقطة ختامية ترتفع فوق صفوف الطماطم عند الغروب"
          />
          <ClaimBadge kind="broll" position="top-left" />
        </>
      ) : null}

      {frame < s4Frames ? <KineticCaption clipId="v2_s4" /> : null}

      {frame >= s4Frames ? (
        <Sequence from={s4Frames}>
          <BrandStinger />
          <Audio src={staticFile("sfx/emerald_chime.wav")} volume={0.65} />
        </Sequence>
      ) : null}
    </SceneWrapper>
  );
};

export const Video2Demo: React.FC = () => {
  const s1 = getClip("v2_s1").durationFrames;
  const s2 = getClip("v2_peshoy").durationFrames;
  const s3 = getClip("v2_s3").durationFrames;
  const s4 = getClip("v2_s4").durationFrames;
  const stinger = secToFrames(3.0);

  const overlap = 6;
  const t1 = 0;
  const t2 = t1 + s1 - overlap;
  const t3 = t2 + s2 - overlap;
  const t4 = t3 + s3 - overlap;
  const total = t4 + s4 + stinger;

  // Hard mute music window during Piper TTS in v2_s4 (20s -> 31s)
  const piperStart = t4 + secToFrames(20);
  const piperEnd = t4 + secToFrames(31);
  const musicSrc = manifest.musicBed || "sfx/ambient_bed_fallback.wav";

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Audio
        src={staticFile(musicSrc)}
        loop
        volume={(f) => {
          if (f >= piperStart && f <= piperEnd) {
            return 0;
          }
          if (f >= piperStart - 10 && f < piperStart) {
            return interpolate(f, [piperStart - 10, piperStart], [0.08, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          }
          if (f > piperEnd && f <= piperEnd + 10) {
            return interpolate(f, [piperEnd, piperEnd + 10], [0, 0.08], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          }
          if (f < 24 || f > total - stinger) return 0.2;
          return 0.08;
        }}
      />

      <Sequence from={t1} durationInFrames={s1}>
        <V2Scene1 />
      </Sequence>
      <Sequence from={t2} durationInFrames={s2}>
        <V2Scene2 />
      </Sequence>
      <Sequence from={t3} durationInFrames={s3}>
        <V2Scene3 />
      </Sequence>
      <Sequence from={t4} durationInFrames={s4 + stinger}>
        <V2Scene4AndStinger />
      </Sequence>
    </AbsoluteFill>
  );
};
