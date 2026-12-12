import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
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
  ProceduralGrain,
  Vignette,
} from "../components/FilmStack";
import {
  ECGFlatlineMonitor,
  LabToFieldCollapse,
  MathProof0594AndPrism,
  Phase2Gauges,
  QualityGateScanner,
  SpecularPhoneStage,
} from "../components/SetPieces";
import { getClip, manifest, secToFrames } from "../data/manifest";
import { theme } from "../theme";

export function getVideo1DurationFrames(): number {
  const s1 = getClip("v1_s1").durationFrames;
  const s2 = getClip("v1_s2_peshoy").durationFrames;
  const s3 = getClip("v1_s3").durationFrames;
  const s4 = getClip("v1_s4_peshoy").durationFrames;
  const s5 = getClip("v1_s5").durationFrames;
  const s6 = getClip("v1_s6_peshoy").durationFrames;
  const s7 = getClip("v1_s7").durationFrames;
  const stinger = secToFrames(3.0);
  // 6-frame J-cut overlaps between scenes (6 * 6 = 36 frames)
  return s1 + s2 + s3 + s4 + s5 + s6 + s7 + stinger - 36;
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

const V1Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const f9 = secToFrames(9);
  const f17 = secToFrames(17);

  return (
    <SceneWrapper accent={frame >= f17 + 60 ? theme.colors.crimson : theme.colors.emerald}>
      <SpeakerFrame
        clipId="v1_s1"
        title="محمود حاتم — الهوك الإنساني وبداية القصة"
        beatNote="تخيّل مزارع واقف في أرضه الصبح… دقة المعمل 99.35% بتنهار في الحقل لـ 31.4%!"
        mode={frame >= f9 && frame < f17 ? "hero" : "hidden-audio-only"}
      />

      {frame < f9 ? (
        <>
          <CinematicBrollLayer
            brollId="broll_01_farmer_dilemma"
            title="حيرة المزارع أمام الورقة الذابلة"
            beatNote="لقطة سينمائية ذهبية لمزارع مصري يفحص ورقة طماطم"
          />
          <ClaimBadge kind="broll" position="top-left" />
          <div
            dir="rtl"
            style={{
              position: "absolute",
              top: 140,
              right: theme.safeZone.x,
              display: "flex",
              flexDirection: "column",
              gap: 16,
              zIndex: 30,
            }}
          >
            <Entrance delay={18}>
              <div
                style={{
                  padding: "12px 24px",
                  borderRadius: 16,
                  backgroundColor: "rgba(5, 12, 9, 0.78)",
                  border: `1px solid ${theme.colors.waterGlow}55`,
                  fontFamily: theme.fonts.arabic,
                  fontSize: 28,
                  fontWeight: 700,
                  color: theme.colors.waterGlow,
                }}
              >
                يروي زيادة ويهدر ميه؟ 💧
              </div>
            </Entrance>
            <Entrance delay={55}>
              <div
                style={{
                  padding: "12px 24px",
                  borderRadius: 16,
                  backgroundColor: "rgba(5, 12, 9, 0.78)",
                  border: `1px solid ${theme.colors.amberGlow}55`,
                  fontFamily: theme.fonts.arabic,
                  fontSize: 28,
                  fontWeight: 700,
                  color: theme.colors.amberGlow,
                }}
              >
                ولا يرش مبيد غالي؟ 🧪
              </div>
            </Entrance>
          </div>
        </>
      ) : null}

      {frame >= f9 && frame < f17 ? (
        <LowerThird
          name="محمود حاتم & بيشوي نسيم"
          role="معهد الكوزن المصري الياباني EJ-KOSEN · FarmLens"
          startFrame={f9 + 8}
          durationFrames={f17 - f9 - 12}
        />
      ) : null}

      {frame >= f17 ? (
        <Sequence from={f17}>
          <CinematicBrollLayer
            brollId="broll_02_lab_to_field_collapse"
            title="انهيار دقة المختبر في الحقل"
            beatNote="تحوّل درامي من بيئة معملية معقمة إلى حقل طماطم حقيقي"
            dimOpacity={0.36}
          />
          <ClaimBadge kind="literature" extra="Mohanty et al." position="top-left" />
          <ClaimBadge kind="broll" position="top-right" />
          <LabToFieldCollapse />
          <Sequence from={58} durationInFrames={20}>
            <Audio src={staticFile("sfx/alarm_pulse.wav")} volume={0.55} />
          </Sequence>
        </Sequence>
      ) : null}

      <KineticCaption clipId="v1_s1" />
    </SceneWrapper>
  );
};

const V1Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f16 = secToFrames(16);
  const isFlatlinePart = frame >= f16;

  const beamPulse = 0.7 + 0.3 * Math.sin(frame / 10);
  const leftEnter = spring({ frame, fps, config: theme.spring.smooth });

  return (
    <SceneWrapper accent={isFlatlinePart ? theme.colors.crimson : theme.colors.water}>
      <SpeakerFrame
        clipId="v1_s2_peshoy"
        title="بيشوي نسيم — فشل الأنظمة القديمة (50% + دمج)"
        beatNote="ليه الأنظمة الذكية القديمة كانت بتفشل؟ قيمة وهمية 50% عند فصل الحساس"
        mode={isFlatlinePart ? "pip-bottom-right" : "split-right"}
      />

      <ClaimBadge kind="math" extra="تدقيق الكود" position="top-left" />

      {!isFlatlinePart ? (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 110,
            left: theme.safeZone.x,
            width: "46%",
            bottom: 140,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
            opacity: leftEnter,
            zIndex: 20,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(5, 12, 9, 0.84)",
              border: `1px solid ${theme.colors.crimsonGlow}55`,
              backdropFilter: "blur(16px)",
              borderRadius: 26,
              padding: "30px 34px",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div
              style={{
                fontFamily: theme.fonts.arabic,
                fontSize: 30,
                fontWeight: 700,
                color: theme.colors.text,
              }}
            >
              خلط الإشارات في الأنظمة القديمة
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: "rgba(34, 197, 94, 0.14)",
                  border: `1px solid ${theme.colors.emeraldGlow}55`,
                  fontFamily: theme.fonts.arabic,
                  fontSize: 20,
                  color: theme.colors.emeraldGlow,
                }}
              >
                صورة الورقة
              </div>
              <span style={{ color: theme.colors.crimsonGlow, fontSize: 26 }}>+</span>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: "rgba(56, 189, 248, 0.14)",
                  border: `1px solid ${theme.colors.waterGlow}55`,
                  fontFamily: theme.fonts.arabic,
                  fontSize: 20,
                  color: theme.colors.waterGlow,
                }}
              >
                حساس التربة
              </div>
              <span style={{ color: theme.colors.crimsonGlow, fontSize: 26 }}>→</span>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "rgba(239, 68, 68, 0.2)",
                  border: `1px solid ${theme.colors.crimsonGlow}`,
                  fontFamily: theme.fonts.arabic,
                  fontSize: 20,
                  fontWeight: 700,
                  color: theme.colors.crimsonGlow,
                  opacity: beamPulse,
                }}
              >
                إنذار كاذب!
              </div>
            </div>

            <div
              style={{
                padding: "12px 18px",
                borderRadius: 14,
                backgroundColor: "rgba(34, 197, 94, 0.12)",
                border: `1px solid ${theme.colors.emeraldGlow}44`,
                fontFamily: theme.fonts.arabic,
                fontSize: 22,
                fontWeight: 700,
                color: theme.colors.emeraldGlow,
              }}
            >
              الحقيقة: نبتة سليمة ولا يوجد إهلاك
            </div>
          </div>
        </div>
      ) : (
        <Sequence from={f16}>
          <ECGFlatlineMonitor disconnectFrame={90} />
          <Sequence from={88} durationInFrames={20}>
            <Audio src={staticFile("sfx/alarm_pulse.wav")} volume={0.6} />
          </Sequence>
        </Sequence>
      )}

      <KineticCaption clipId="v1_s2_peshoy" />
    </SceneWrapper>
  );
};

const V1Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const f20 = secToFrames(20);
  const f30 = secToFrames(30);

  return (
    <SceneWrapper accent={frame < secToFrames(12) ? theme.colors.crimson : theme.colors.emerald}>
      <SpeakerFrame
        clipId="v1_s3"
        title="محمود حاتم — البرهان الرياضي 0.594 → 0.01 وفصل الأدلة"
        beatNote="إثبات 0.594 بالرياضيات ثم منشور الأدلة الأربعة وعداد التدفق"
        mode={frame >= f30 ? "split-right" : "hidden-audio-only"}
        startFromSec={frame >= f30 ? 30 : 0}
      />

      {frame < f20 ? (
        <>
          <ClaimBadge kind="math" extra="تدقيق الكود" position="top-left" />
          <MathProof0594AndPrism prismStartFrame={secToFrames(12)} />
          <Sequence from={secToFrames(12) + 28} durationInFrames={36}>
            <Audio src={staticFile("sfx/emerald_chime.wav")} volume={0.55} />
          </Sequence>
        </>
      ) : null}

      {frame >= f20 && frame < f30 ? (
        <Sequence from={f20}>
          <CinematicBrollLayer
            brollId="broll_03_root_zone_cross_section"
            title="مقطع عرضي لمنطقة الجذور"
            beatNote="مجس سطحي + مجس عميق + عداد تدفق يحاسب على كل لتر"
            dimOpacity={0.24}
          />
          <ClaimBadge kind="broll" position="top-left" />
          <div
            dir="rtl"
            style={{
              position: "absolute",
              top: 120,
              right: theme.safeZone.x,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              zIndex: 30,
            }}
          >
            {["مجس سطحي (Root Shallow)", "مجس عميق (Root Deep)", "عداد تدفق — لتر فعلي"].map(
              (label, idx) => (
                <Entrance key={label} delay={idx * 10}>
                  <div
                    style={{
                      padding: "12px 22px",
                      borderRadius: 14,
                      backgroundColor: "rgba(5, 12, 9, 0.82)",
                      border: `1px solid ${theme.colors.waterGlow}66`,
                      fontFamily: theme.fonts.arabic,
                      fontSize: 24,
                      fontWeight: 700,
                      color: theme.colors.waterGlow,
                    }}
                  >
                    ● {label}
                  </div>
                </Entrance>
              )
            )}
          </div>
        </Sequence>
      ) : null}

      {frame >= f30 ? (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 120,
            left: theme.safeZone.x,
            width: "46%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            zIndex: 25,
          }}
        >
          <Entrance delay={4}>
            <div
              style={{
                backgroundColor: "rgba(5, 12, 9, 0.86)",
                border: `1px solid ${theme.colors.emeraldGlow}55`,
                borderRadius: 24,
                padding: "28px 34px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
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
                سجل حي للنبتة عبر علامة <BiDi mono>ArUco</BiDi>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  fontFamily: theme.fonts.arabic,
                  fontSize: 22,
                  color: theme.colors.emeraldGlow,
                  fontWeight: 700,
                }}
              >
                <span>يوم 1</span>
                <span>←</span>
                <span>يوم 3</span>
                <span>←</span>
                <span>يوم 7</span>
              </div>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <span
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: "rgba(34, 197, 94, 0.16)",
                    border: `1px solid ${theme.colors.emeraldGlow}`,
                    fontFamily: theme.fonts.arabic,
                    fontSize: 21,
                    fontWeight: 700,
                    color: theme.colors.emeraldGlow,
                  }}
                >
                  أوفلاين <BiDi mono>100%</BiDi>
                </span>
                <span
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: "rgba(56, 189, 248, 0.16)",
                    border: `1px solid ${theme.colors.waterGlow}`,
                    fontFamily: theme.fonts.mono,
                    fontSize: 21,
                    fontWeight: 700,
                    color: theme.colors.waterGlow,
                  }}
                >
                  <BiDi mono>$50 – $150</BiDi>
                </span>
              </div>
            </div>
          </Entrance>
        </div>
      ) : null}

      <KineticCaption clipId="v1_s3" />
    </SceneWrapper>
  );
};

const V1Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const f6 = secToFrames(6);
  const f14 = secToFrames(14);
  const f24 = secToFrames(24);

  return (
    <SceneWrapper accent={frame < f6 ? theme.colors.water : theme.colors.emerald}>
      <SpeakerFrame
        clipId="v1_s4_peshoy"
        title="بيشوي نسيم — التشغيل المحلي ومنع التخمين"
        beatNote="ESP32 + Raspberry Pi · بوابة الجودة وتنظيف العدسة"
        mode={
          frame < f6
            ? "hidden-audio-only"
            : frame < f14
            ? "split-right"
            : "pip-bottom-right"
        }
      />

      {frame < f6 ? (
        <>
          <CinematicBrollLayer
            brollId="broll_04_node_on_tree_field"
            title="تثبيت العقدة في الحقل"
            beatNote="تصوّر ميداني للتثبيت على الجذع أو العمود"
          />
          <ClaimBadge kind="field_concept" position="top-left" />
          <div
            dir="rtl"
            style={{
              position: "absolute",
              top: 120,
              right: theme.safeZone.x,
              padding: "16px 26px",
              borderRadius: 18,
              backgroundColor: "rgba(5, 12, 9, 0.84)",
              border: `1px solid ${theme.colors.waterGlow}55`,
              fontFamily: theme.fonts.mono,
              fontSize: 22,
              fontWeight: 700,
              color: theme.colors.text,
              zIndex: 30,
            }}
          >
            <BiDi mono>ESP32 ↔ Wi-Fi محلي ↔ Raspberry Pi 4</BiDi> · صفر إنترنت
          </div>
        </>
      ) : null}

      {frame >= f6 && frame < f14 ? (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: theme.safeZone.x,
            width: "46%",
            zIndex: 25,
          }}
        >
          <Sequence from={f6}>
            <QualityGateScanner />
          </Sequence>
        </div>
      ) : null}

      {frame >= f14 && frame < f24 ? (
        <Sequence from={f14}>
          <Camera25D zoomFrom={0.98} zoomTo={1.03}>
            <AbsoluteFill
              style={{
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
                gap: 48,
                paddingBottom: 60,
              }}
            >
              <SpecularPhoneStage
                src="assets/framed/06_camera_live_hud_ar_light.png"
                rotateY={-10}
                height={580}
              />
              <Entrance delay={12}>
                <div
                  dir="rtl"
                  style={{
                    backgroundColor: "rgba(5, 12, 9, 0.86)",
                    border: `1.5px solid ${theme.colors.amberGlow}88`,
                    borderRadius: 22,
                    padding: "26px 34px",
                    maxWidth: 440,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      fontFamily: theme.fonts.arabic,
                      fontSize: 28,
                      fontWeight: 700,
                      color: theme.colors.amberGlow,
                    }}
                  >
                    ⚠️ نظّف العدسة وأعد التصوير
                  </div>
                  <div
                    style={{
                      fontFamily: theme.fonts.arabic,
                      fontSize: 22,
                      color: theme.colors.textMuted,
                    }}
                  >
                    بوابة الجودة تمنع أي تشخيص عشوائي عند تغبّش الصورة
                  </div>
                </div>
              </Entrance>
            </AbsoluteFill>
          </Camera25D>
        </Sequence>
      ) : null}

      {frame >= f24 ? (
        <Sequence from={f24}>
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: 70,
            }}
          >
            <Entrance delay={4}>
              <div
                dir="rtl"
                style={{
                  backgroundColor: "rgba(5, 12, 9, 0.88)",
                  border: `1.5px solid ${theme.colors.emeraldGlow}88`,
                  borderRadius: 26,
                  padding: "34px 48px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  maxWidth: 740,
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fonts.arabic,
                    fontSize: 30,
                    fontWeight: 700,
                    color: theme.colors.amberGlow,
                  }}
                >
                  🔧 افحص توصيل حساس التربة
                </div>
                <div
                  style={{
                    fontFamily: theme.fonts.arabic,
                    fontSize: 26,
                    fontWeight: 700,
                    color: theme.colors.emeraldGlow,
                  }}
                >
                  ✅ نتيجة واضحة وسليمة — بدون أي تخمين
                </div>
              </div>
            </Entrance>
          </AbsoluteFill>
        </Sequence>
      ) : null}

      <KineticCaption clipId="v1_s4_peshoy" />
    </SceneWrapper>
  );
};

const V1Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const f10 = secToFrames(10);
  const f19 = secToFrames(19);
  const f22 = secToFrames(22);

  return (
    <SceneWrapper accent={frame >= f19 ? theme.colors.amber : theme.colors.emerald}>
      <SpeakerFrame
        clipId="v1_s5"
        title="محمود حاتم — التحقق المعملي، التطبيق، وأهداف المرحلة الثانية"
        beatNote="3 اختبارات HIL · جولة 3D للتطبيق · أهداف المرحلة الثانية بشفافية"
        mode={frame >= f19 && frame < f22 ? "hero" : "hidden-audio-only"}
        startFromSec={frame >= f19 ? 19 : 0}
      />

      {frame < f10 ? (
        <>
          <ClaimBadge kind="hil" position="top-left" />
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: 50,
            }}
          >
            <div
              dir="rtl"
              style={{
                backgroundColor: "rgba(5, 12, 9, 0.88)",
                border: `1px solid ${theme.colors.emeraldGlow}55`,
                borderRadius: 28,
                padding: "34px 46px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                width: 820,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.arabic,
                  fontSize: 30,
                  fontWeight: 700,
                  color: theme.colors.text,
                }}
              >
                نتائج حقن الأعطال المعملية (المرحلة الأولى)
              </div>
              {[
                { text: "فصل حساس التربة ← غير متاح (بدون 50% وهمية)", delay: 18 },
                { text: "تغبيش العدسة ← امتناع تلقائي عن التخمين", delay: 48 },
                { text: "نبتة سليمة 99% ← V = 0.01 (صفر إنذار كاذب)", delay: 78 },
              ].map((item) => (
                <Entrance key={item.text} delay={item.delay}>
                  <div
                    style={{
                      padding: "16px 24px",
                      borderRadius: 16,
                      backgroundColor: "rgba(34, 197, 94, 0.12)",
                      border: `1px solid ${theme.colors.emeraldGlow}55`,
                      fontFamily: theme.fonts.arabic,
                      fontSize: 24,
                      fontWeight: 700,
                      color: theme.colors.emeraldGlow,
                    }}
                  >
                    ✅ {item.text}
                  </div>
                </Entrance>
              ))}
            </div>
          </AbsoluteFill>
          <Sequence from={16} durationInFrames={8}>
            <Audio src={staticFile("sfx/tech_tick.wav")} volume={0.65} />
          </Sequence>
          <Sequence from={46} durationInFrames={8}>
            <Audio src={staticFile("sfx/tech_tick.wav")} volume={0.65} />
          </Sequence>
          <Sequence from={76} durationInFrames={8}>
            <Audio src={staticFile("sfx/tech_tick.wav")} volume={0.65} />
          </Sequence>
        </>
      ) : null}

      {frame >= f10 && frame < f19 ? (
        <Sequence from={f10}>
          <ClaimBadge kind="advisory" position="top-left" />
          <Camera25D zoomFrom={0.98} zoomTo={1.03}>
            <AbsoluteFill
              style={{
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
                gap: 36,
                paddingBottom: 60,
              }}
            >
              <SpecularPhoneStage
                src="assets/framed/03_dashboard_healthy_ar_light.png"
                rotateY={-12}
                delay={0}
                height={560}
              />
              <SpecularPhoneStage
                src="assets/framed/04_dashboard_blight_alert_voiceover_ar_dark.png"
                rotateY={0}
                delay={8}
                height={600}
              />
              <SpecularPhoneStage
                src="assets/framed/05_dashboard_water_stress_en_light.png"
                rotateY={12}
                delay={16}
                height={560}
              />
            </AbsoluteFill>
          </Camera25D>
        </Sequence>
      ) : null}

      {frame >= f22 ? (
        <Sequence from={f22}>
          <ClaimBadge kind="phase2" position="top-left" />
          <Phase2Gauges />
        </Sequence>
      ) : null}

      <KineticCaption clipId="v1_s5" />
    </SceneWrapper>
  );
};

const V1Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const pillars = [
    { atSec: 1.0, title: "إيه اللي شايفه", tag: "V / W" },
    { atSec: 3.0, title: "إيه اللي مش متأكد منه", tag: "Q" },
    { atSec: 5.0, title: "إيه الخطوة الجاية", tag: "A" },
  ];

  return (
    <SceneWrapper accent={theme.colors.emerald}>
      <SpeakerFrame
        clipId="v1_s6_peshoy"
        title="بيشوي نسيم — أربع أدلة وقرار واحد"
        beatNote="إيه اللي شايفه، وإيه اللي مش متأكد منه، وإيه الخطوة الجاية"
        mode="hero"
      />

      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 96,
          left: theme.safeZone.x,
          right: theme.safeZone.x,
          display: "flex",
          justifyContent: "center",
          gap: 24,
          zIndex: 35,
        }}
      >
        {pillars.map((p) => {
          const start = secToFrames(p.atSec);
          if (frame < start) return null;
          return (
            <Sequence key={p.tag} from={start} layout="none">
              <Entrance delay={0}>
                <div
                  style={{
                    padding: "16px 26px",
                    borderRadius: 18,
                    backgroundColor: "rgba(5, 12, 9, 0.86)",
                    border: `1px solid ${theme.colors.emeraldGlow}66`,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: theme.colors.emeraldGlow,
                    }}
                  >
                    <BiDi mono>{p.tag}</BiDi>
                  </span>
                  <span
                    style={{
                      fontFamily: theme.fonts.arabic,
                      fontSize: 26,
                      fontWeight: 700,
                      color: theme.colors.text,
                    }}
                  >
                    {p.title}
                  </span>
                </div>
              </Entrance>
            </Sequence>
          );
        })}
      </div>

      <KineticCaption clipId="v1_s6_peshoy" />
    </SceneWrapper>
  );
};

const V1Scene7AndStinger: React.FC = () => {
  const frame = useCurrentFrame();
  const s7Frames = getClip("v1_s7").durationFrames;
  const fHalf = Math.round(s7Frames * 0.45);

  return (
    <SceneWrapper accent={theme.colors.emerald}>
      <SpeakerFrame
        clipId="v1_s7"
        title="محمود حاتم — الختام النهائي"
        beatNote="قرار واحد صادق… يحمي المحصول، يصون الميه، ويحفظ تعب المزارع"
        mode={frame < fHalf ? "hero" : "hidden-audio-only"}
      />

      {frame >= fHalf && frame < s7Frames ? (
        <>
          <CinematicBrollLayer
            brollId="broll_05_farmer_relief_voiceover"
            title="ابتسامة المزارع في الحقل عند الغروب"
            beatNote="كاميرا ترتفع فوق صفوف الطماطم عند الغروب"
          />
          <ClaimBadge kind="broll" position="top-left" />
        </>
      ) : null}

      {frame < s7Frames ? <KineticCaption clipId="v1_s7" /> : null}

      {frame >= s7Frames ? (
        <Sequence from={s7Frames}>
          <BrandStinger />
          <Audio src={staticFile("sfx/emerald_chime.wav")} volume={0.65} />
        </Sequence>
      ) : null}
    </SceneWrapper>
  );
};

export const Video1Scientific: React.FC = () => {
  const s1 = getClip("v1_s1").durationFrames;
  const s2 = getClip("v1_s2_peshoy").durationFrames;
  const s3 = getClip("v1_s3").durationFrames;
  const s4 = getClip("v1_s4_peshoy").durationFrames;
  const s5 = getClip("v1_s5").durationFrames;
  const s6 = getClip("v1_s6_peshoy").durationFrames;
  const s7 = getClip("v1_s7").durationFrames;
  const stinger = secToFrames(3.0);

  const overlap = 6;
  const t1 = 0;
  const t2 = t1 + s1 - overlap;
  const t3 = t2 + s2 - overlap;
  const t4 = t3 + s3 - overlap;
  const t5 = t4 + s4 - overlap;
  const t6 = t5 + s5 - overlap;
  const t7 = t6 + s6 - overlap;
  const total = t7 + s7 + stinger;

  const musicSrc = manifest.musicBed || "sfx/ambient_bed_fallback.wav";

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Audio
        src={staticFile(musicSrc)}
        loop
        volume={(f) => {
          if (f < 24 || f > total - stinger) return 0.2;
          return 0.08;
        }}
      />

      <Sequence from={t1} durationInFrames={s1}>
        <V1Scene1 />
      </Sequence>
      <Sequence from={t2} durationInFrames={s2}>
        <V1Scene2 />
      </Sequence>
      <Sequence from={t3} durationInFrames={s3}>
        <V1Scene3 />
      </Sequence>
      <Sequence from={t4} durationInFrames={s4}>
        <V1Scene4 />
      </Sequence>
      <Sequence from={t5} durationInFrames={s5}>
        <V1Scene5 />
      </Sequence>
      <Sequence from={t6} durationInFrames={s6}>
        <V1Scene6 />
      </Sequence>
      <Sequence from={t7} durationInFrames={s7 + stinger}>
        <V1Scene7AndStinger />
      </Sequence>
    </AbsoluteFill>
  );
};
