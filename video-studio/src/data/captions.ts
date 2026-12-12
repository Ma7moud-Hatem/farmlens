import { theme } from "../theme";

export type HighlightTone = "crimson" | "emerald" | "water" | "amber";

export interface CaptionSegment {
  startSec: number;
  endSec: number;
  line1: string;
  line2?: string;
  highlights?: Array<{ text: string; tone: HighlightTone }>;
}

export interface ClipCaptionTrack {
  refDurationSec: number;
  segments: CaptionSegment[];
}

export const TONE_COLORS: Record<HighlightTone, string> = {
  crimson: theme.colors.crimsonGlow,
  emerald: theme.colors.emeraldGlow,
  water: theme.colors.waterGlow,
  amber: theme.colors.amberGlow,
};

export const CAPTIONS: Record<string, ClipCaptionTrack> = {
  v1_s1: {
    refDurationSec: 14.0,
    segments: [
      {
        startSec: 0.2,
        endSec: 4.8,
        line1: "مزارع قدام ورقة طماطم دبلانة: يروي زيادة؟",
        line2: "ولا يرش مبيد غالي وهو مش متأكد؟",
        highlights: [{ text: "يروي زيادة؟", tone: "water" }],
      },
      {
        startSec: 5.0,
        endSec: 8.6,
        line1: "أنا محمود حاتم، ومعايا بيشوي نسيم — EJ-KOSEN",
        line2: "وده نظام FarmLens",
        highlights: [{ text: "FarmLens", tone: "emerald" }],
      },
      {
        startSec: 8.8,
        endSec: 13.8,
        line1: "الآفات بتضيّع 40% من المحاصيل، ودقة المعمل 99.35%",
        line2: "بتنهار في الحقل الحقيقي لـ 31.4% بس!",
        highlights: [
          { text: "99.35%", tone: "emerald" },
          { text: "31.4%", tone: "crimson" },
        ],
      },
    ],
  },

  v1_s2_peshoy: {
    refDurationSec: 31.0,
    segments: [
      {
        startSec: 0.2,
        endSec: 7.5,
        line1: "ليه الأنظمة الذكية القديمة كانت بتفشل؟",
        line2: "لأنها كانت بتدمج قراءة الحساسات مع صورة النبات",
      },
      {
        startSec: 7.7,
        endSec: 15.2,
        line1: "وده كان بيظهر إنذار مرض كاذب أو إهلاك في التربة",
        line2: "لكن في الحقيقة مفيش لا مرض ولا إهلاك",
        highlights: [{ text: "إنذار مرض كاذب", tone: "crimson" }],
      },
      {
        startSec: 15.6,
        endSec: 23.2,
        line1: "لما الحساسات تفصل، الجهاز كان بيستخدم",
        line2: "نتيجة وهمية لرطوبة التربة وهي 50%!",
        highlights: [{ text: "50%", tone: "crimson" }],
      },
      {
        startSec: 23.5,
        endSec: 30.6,
        line1: "فالرقم ده نتيجة مضللة ومفيش أصلًا قراءة للتربة",
        line2: "لأن الحساس بيكون مفصول",
        highlights: [{ text: "نتيجة مضللة", tone: "crimson" }],
      },
    ],
  },

  v1_s3: {
    refDurationSec: 16.5,
    segments: [
      {
        startSec: 0.2,
        endSec: 5.8,
        line1: "أثبتنا بالرياضيات: نبتة سليمة بثقة 99% طلعت خطر 0.594",
        line2: "يعني إنذار مرض كاذب فوق عتبة 0.50!",
        highlights: [
          { text: "0.594", tone: "crimson" },
          { text: "إنذار مرض كاذب", tone: "crimson" },
        ],
      },
      {
        startSec: 6.0,
        endSec: 11.2,
        line1: "فأعدنا البناء على فصل الأدلة: 4 مؤشرات مستقلة",
        line2: "ونزل الخطر البصري الكاذب من 0.594 إلى 0.01 (-98.3%)",
        highlights: [
          { text: "فصل الأدلة", tone: "emerald" },
          { text: "0.01", tone: "emerald" },
        ],
      },
      {
        startSec: 11.4,
        endSec: 16.3,
        line1: "مياه الجذور بعمقين وعداد تدفق + سجل ArUco",
        line2: "أوفلاين 100% وبتكلفة 50 إلى 150 دولار بس",
        highlights: [
          { text: "عمقين", tone: "water" },
          { text: "أوفلاين 100%", tone: "emerald" },
        ],
      },
    ],
  },

  v1_s4_peshoy: {
    refDurationSec: 29.0,
    segments: [
      {
        startSec: 0.2,
        endSec: 5.0,
        line1: "النظام بيشتغل محليًا بالكامل على",
        line2: "ESP32 و Raspberry Pi بدون إنترنت",
        highlights: [{ text: "محليًا", tone: "emerald" }],
      },
      {
        startSec: 5.2,
        endSec: 12.6,
        line1: "ما بيشتغلش غير لما يتأكد إن الصور واضحة",
        line2: "والحساسات نتايجها حديثة — وممنوع التخمين",
        highlights: [{ text: "ممنوع التخمين", tone: "amber" }],
      },
      {
        startSec: 12.9,
        endSec: 20.8,
        line1: "لو فيه عيب في الكاميرا بيتواصل مع المزارع",
        line2: "ويطلب تنظيف العدسة وإعادة التصوير",
        highlights: [{ text: "تنظيف العدسة", tone: "amber" }],
      },
      {
        startSec: 21.1,
        endSec: 28.6,
        line1: "ولو فيه عيب في الحساسات بيوجّهه يفحص التوصيل",
        line2: "علشان يدّي نتيجة واضحة وسليمة من غير تخمين",
        highlights: [{ text: "نتيجة واضحة وسليمة", tone: "emerald" }],
      },
    ],
  },

  v1_s5: {
    refDurationSec: 14.5,
    segments: [
      {
        startSec: 0.2,
        endSec: 4.8,
        line1: "في المرحلة الأولى اختبرنا حقن الأعطال معمليًا",
        line2: "والنظام رصد كل عطل بدون ولا رقم وهمي",
        highlights: [{ text: "بدون ولا رقم وهمي", tone: "emerald" }],
      },
      {
        startSec: 5.0,
        endSec: 9.2,
        line1: "تطبيق بالعربي والإنجليزي + صوت Piper TTS أوفلاين",
        line2: "وبسياسة إرشادية فقط تحفظ قرار المزارع",
        highlights: [
          { text: "Piper TTS", tone: "emerald" },
          { text: "إرشادية فقط", tone: "amber" },
        ],
      },
      {
        startSec: 9.4,
        endSec: 14.3,
        line1: "بكل شفافية: في تجربة 12 أسبوع بـ 5 نماذج مقارنة",
        line2: "بنستهدف حساسية ≥ 85% وخفض الإنذار الكاذب ≥ 20%",
        highlights: [
          { text: "بنستهدف", tone: "amber" },
          { text: "85%", tone: "amber" },
          { text: "20%", tone: "amber" },
        ],
      },
    ],
  },

  v1_s6_peshoy: {
    refDurationSec: 9.5,
    segments: [
      {
        startSec: 0.2,
        endSec: 4.8,
        line1: "FarmLens بيقول للمزارع: إيه اللي شايفه،",
        line2: "وإيه اللي مش متأكد منه، وإيه الخطوة الجاية",
      },
      {
        startSec: 5.0,
        endSec: 9.2,
        line1: "أربع أدلة… وقرار واحد صادق",
        highlights: [{ text: "قرار واحد صادق", tone: "emerald" }],
      },
    ],
  },

  v1_s7: {
    refDurationSec: 3.5,
    segments: [
      {
        startSec: 0.1,
        endSec: 3.4,
        line1: "قرار واحد صادق… يحمي المحصول، يصون الميه،",
        line2: "ويحفظ تعب المزارع. شكرًا لحضراتكم.",
        highlights: [{ text: "قرار واحد صادق", tone: "emerald" }],
      },
    ],
  },

  v2_s1: {
    refDurationSec: 14.0,
    segments: [
      {
        startSec: 0.2,
        endSec: 6.8,
        line1: "أهلاً بكم في العرض العملي لـ FarmLens v0.3.0",
        line2: "شغال أوفلاين 100% على هوتسبوت الموبايل بدون أي نت",
        highlights: [{ text: "أوفلاين 100%", tone: "emerald" }],
      },
      {
        startSec: 7.0,
        endSec: 13.7,
        line1: "جهد آمن 3.3–5 فولت داخل علبة مطبوعة 3D للحقل",
        line2: "خلونا نبدأ بأول طبقة: عين النظام على المحصول",
      },
    ],
  },

  v2_peshoy: {
    refDurationSec: 29.5,
    segments: [
      {
        startSec: 0.2,
        endSec: 9.0,
        line1: "FarmLens بيعتمد على كاميرات بتراقب الأمراض الحيوية",
        line2: "الموجودة على النبتة أو على ورقة النبات",
      },
      {
        startSec: 9.2,
        endSec: 16.2,
        line1: "الكاميرا بتشتغل عبر Raspberry Pi",
        line2: "وبتوصلنا على التطبيق المحلي مباشرة",
      },
      {
        startSec: 16.5,
        endSec: 29.0,
        line1: "الكاميرا مثبّتة في أعلى مكان بالحقل على عمود أو شجرة",
        line2: "بتصوّر النبات وتبعت النتيجة فورًا على التطبيق",
        highlights: [{ text: "التطبيق", tone: "emerald" }],
      },
    ],
  },

  v2_s3: {
    refDurationSec: 35.5,
    segments: [
      {
        startSec: 0.2,
        endSec: 7.2,
        line1: "وحدة ESP32 بتقيس رطوبة التربة على عمقين — سطحي وعميق —",
        line2: "مع عداد تدفق فعلي وتبعتها محليًا لـ SQLite",
        highlights: [
          { text: "عمقين", tone: "water" },
          { text: "عداد تدفق", tone: "water" },
        ],
      },
      {
        startSec: 7.5,
        endSec: 12.6,
        line1: "الأهم: النظام بيتصرف إزاي وقت العطل؟ تعالوا نجرب لايف!",
      },
      {
        startSec: 12.8,
        endSec: 23.4,
        line1: "أول ما العدسة تتغبّش، بوابة الجودة بترفض التخمين",
        line2: "وبتطلب تنظيف العدسة وإعادة التصوير فورًا",
        highlights: [{ text: "بترفض التخمين", tone: "amber" }],
      },
      {
        startSec: 23.6,
        endSec: 35.2,
        line1: "ولو الحساس اتفصل… مفيش 50% وهمية! الحالة: غير متاح",
        line2: "والكاميرا بتفضل تراقب الورقة لوحدها بدون خلط",
        highlights: [
          { text: "50%", tone: "crimson" },
          { text: "غير متاح", tone: "amber" },
        ],
      },
    ],
  },

  v2_s4: {
    refDurationSec: 36.5,
    segments: [
      {
        startSec: 0.2,
        endSec: 8.5,
        line1: "تطبيق FarmLens v0.3.0 بيكتشف الـ Pi تلقائيًا بدون IP",
        line2: "عربي وإنجليزي، وضع نهاري وليلي، بث حي وفحص فوري",
        highlights: [{ text: "v0.3.0", tone: "emerald" }],
      },
      {
        startSec: 8.7,
        endSec: 15.2,
        line1: "سجل زمني بأعلى 3 توقعات — والصوت العربي عبر Piper TTS",
        line2: "اسمعوا معايا الصوت الأوفلاين:",
        highlights: [{ text: "Piper TTS", tone: "emerald" }],
      },
      {
        startSec: 15.4,
        endSec: 25.5,
        line1: "[تشغيل التوجيه الصوتي العربي المحلي — Piper TTS]",
        line2: "صوت عربي واضح في قلب الغيط بدون إنترنت!",
        highlights: [{ text: "Piper TTS", tone: "emerald" }],
      },
      {
        startSec: 25.7,
        endSec: 36.2,
        line1: "علامة واضحة: حقيقي أم محاكاة، والقرار إرشادي فقط",
        line2: "ذكاء أمين في جيب كل مزارع. شكرًا لحضراتكم.",
        highlights: [{ text: "إرشادي فقط", tone: "amber" }],
      },
    ],
  },
};
