import { theme } from "../theme";

export type HighlightTone = "crimson" | "emerald" | "water" | "amber";

export interface CaptionSegment {
  startSec: number;
  endSec: number;
  line1: string;
  line2?: string;
  highlights?: Array<{ text: string; tone: HighlightTone }>;
}

export const TONE_COLORS: Record<HighlightTone, string> = {
  crimson: theme.colors.crimsonGlow,
  emerald: theme.colors.emeraldGlow,
  water: theme.colors.waterGlow,
  amber: theme.colors.amberGlow,
};

export const CAPTIONS: Record<string, CaptionSegment[]> = {
  v1_s1: [
    {
      startSec: 0.4,
      endSec: 4.5,
      line1: "تخيّل مزارع واقف في أرضه الصبح…",
      line2: "شاف ورقة طماطم دبلانة أو لونها متغيّر",
    },
    {
      startSec: 4.7,
      endSec: 9.0,
      line1: "يروي زيادة ويهدر ميه؟ ولا يرش مبيد غالي؟",
      line2: "قرار واحد غلط ممكن يضيّع تعب موسم كامل",
      highlights: [{ text: "قرار واحد غلط", tone: "crimson" }],
    },
    {
      startSec: 9.3,
      endSec: 16.8,
      line1: "أنا محمود حاتم، ومعايا بيشوي نسيم — EJ-KOSEN",
      line2: "وده نظام FarmLens",
      highlights: [{ text: "FarmLens", tone: "emerald" }],
    },
    {
      startSec: 17.2,
      endSec: 23.0,
      line1: "الآفات بتضيّع لحد 40% من المحاصيل،",
      line2: "ودقة المعمل 99.35% بتنهار في الحقل لـ 31.4%!",
      highlights: [
        { text: "99.35%", tone: "emerald" },
        { text: "31.4%", tone: "crimson" },
      ],
    },
    {
      startSec: 23.3,
      endSec: 26.8,
      line1: "طب ليه الأنظمة دي بتفشل على أرض الواقع؟",
    },
  ],

  v1_s2_peshoy: [
    {
      startSec: 0.2,
      endSec: 7.5,
      line1: "ليه الأنظمة الذكية القديمة كانت بتفشل؟",
      line2: "لأنها كانت بتدمج قراءة الحساسات مع صورة النبات",
    },
    {
      startSec: 7.8,
      endSec: 15.6,
      line1: "وده كان بيظهر إنذار مرض كاذب أو إهلاك في التربة",
      line2: "لكن في الحقيقة مفيش لا مرض ولا إهلاك",
      highlights: [{ text: "إنذار مرض كاذب", tone: "crimson" }],
    },
    {
      startSec: 16.2,
      endSec: 24.0,
      line1: "لما الحساسات تفصل، الجهاز كان بيستخدم",
      line2: "نتيجة وهمية لرطوبة التربة وهي 50%!",
      highlights: [{ text: "50%", tone: "crimson" }],
    },
    {
      startSec: 24.3,
      endSec: 31.5,
      line1: "فالرقم ده نتيجة مضللة ومفيش أصلًا قراءة للتربة",
      line2: "لأن الحساس بيكون مفصول",
      highlights: [{ text: "نتيجة مضللة", tone: "crimson" }],
    },
  ],

  v1_s3: [
    {
      startSec: 0.3,
      endSec: 6.5,
      line1: "أثبتنا ده بالرياضيات: نبتة سليمة بثقة 99%",
      line2: "كانت بتطلع درجة خطر 0.594 — إنذار كاذب فوق 0.50!",
      highlights: [
        { text: "0.594", tone: "crimson" },
        { text: "إنذار كاذب", tone: "crimson" },
      ],
    },
    {
      startSec: 6.8,
      endSec: 12.2,
      line1: "عشان كده أعدنا بناء FarmLens على مبدأ:",
      line2: "فصل الأدلة — 4 مؤشرات مستقلة بدل رقم واحد خادع",
      highlights: [{ text: "فصل الأدلة", tone: "emerald" }],
    },
    {
      startSec: 12.5,
      endSec: 19.5,
      line1: "القلق البصري على الأمراض بس نزل الخطر الكاذب",
      line2: "من 0.594 إلى 0.01 (-98.3%)",
      highlights: [
        { text: "0.594", tone: "crimson" },
        { text: "0.01", tone: "emerald" },
      ],
    },
    {
      startSec: 20.0,
      endSec: 29.5,
      line1: "وحالة مياه الجذور بمجسين على عمقين",
      line2: "مع عداد تدفق فعلي يحاسب على كل لتر",
      highlights: [
        { text: "عمقين", tone: "water" },
        { text: "عداد تدفق", tone: "water" },
      ],
    },
    {
      startSec: 29.8,
      endSec: 35.6,
      line1: "وسجل حي بعلامة ArUco — أوفلاين 100%",
      line2: "وبتكلفة تقديرية 50 إلى 150 دولار فقط",
      highlights: [{ text: "أوفلاين 100%", tone: "emerald" }],
    },
  ],

  v1_s4_peshoy: [
    {
      startSec: 0.5,
      endSec: 5.5,
      line1: "النظام بيشتغل محليًا بالكامل على",
      line2: "ESP32 و Raspberry Pi بدون إنترنت",
      highlights: [{ text: "محليًا", tone: "emerald" }],
    },
    {
      startSec: 5.8,
      endSec: 12.0,
      line1: "ما بيشتغلش غير لما يتأكد إن الصور واضحة",
      line2: "والحساسات نتايجها حديثة — وممنوع التخمين",
      highlights: [{ text: "ممنوع التخمين", tone: "amber" }],
    },
    {
      startSec: 12.4,
      endSec: 21.5,
      line1: "لو فيه عيب في الكاميرا بيتواصل مع المزارع",
      line2: "ويطلب تنظيف العدسة وإعادة التصوير",
      highlights: [{ text: "تنظيف العدسة", tone: "amber" }],
    },
    {
      startSec: 22.0,
      endSec: 32.0,
      line1: "ولو فيه عيب في الحساسات بيوجّهه يفحص التوصيل",
      line2: "علشان يدّي نتيجة واضحة وسليمة من غير تخمين",
      highlights: [{ text: "نتيجة واضحة وسليمة", tone: "emerald" }],
    },
  ],

  v1_s5: [
    {
      startSec: 0.3,
      endSec: 9.8,
      line1: "اختبرنا ده بحقن أعطال معملية: فصل الحساس، تغبيش العدسة",
      line2: "ونبتة سليمة 99% — بدون ولا رقم وهمي",
      highlights: [{ text: "بدون ولا رقم وهمي", tone: "emerald" }],
    },
    {
      startSec: 10.2,
      endSec: 18.8,
      line1: "تطبيق FarmLens بالعربي والإنجليزي أوفلاين بالكامل",
      line2: "مع صوت عربي محلي Piper TTS وسياسة إرشادية فقط",
      highlights: [
        { text: "Piper TTS", tone: "emerald" },
        { text: "إرشادية فقط", tone: "amber" },
      ],
    },
    {
      startSec: 19.2,
      endSec: 31.5,
      line1: "وبكل شفافية: في تجربة 12 أسبوع بـ 5 نماذج مقارنة",
      line2: "بنستهدف حساسية ≥ 85% وتقليل الإنذار الكاذب ≥ 20%",
      highlights: [
        { text: "بنستهدف", tone: "amber" },
        { text: "85%", tone: "amber" },
        { text: "20%", tone: "amber" },
      ],
    },
  ],

  v1_s6_peshoy: [
    {
      startSec: 0.6,
      endSec: 5.5,
      line1: "FarmLens بيقول للمزارع: إيه اللي شايفه،",
      line2: "وإيه اللي مش متأكد منه، وإيه الخطوة الجاية",
    },
    {
      startSec: 5.7,
      endSec: 10.2,
      line1: "أربع أدلة… وقرار واحد صادق",
      highlights: [{ text: "قرار واحد صادق", tone: "emerald" }],
    },
  ],

  v1_s7: [
    {
      startSec: 0.2,
      endSec: 5.3,
      line1: "قرار واحد صادق… يحمي المحصول، يصون الميه،",
      line2: "ويحفظ تعب المزارع. شكرًا لحضراتكم.",
      highlights: [{ text: "قرار واحد صادق", tone: "emerald" }],
    },
  ],

  v2_s1: [
    {
      startSec: 0.4,
      endSec: 7.5,
      line1: "أهلاً بكم في العرض العملي لـ FarmLens v0.3.0",
      line2: "شغال أوفلاين 100% على هوتسبوت الموبايل بدون أي إنترنت",
      highlights: [{ text: "أوفلاين 100%", tone: "emerald" }],
    },
    {
      startSec: 7.8,
      endSec: 15.6,
      line1: "جهد آمن 3.3 إلى 5 فولت داخل علبة مطبوعة 3D للحقل",
      line2: "خلونا نبدأ بأول طبقة: عين النظام على المحصول",
    },
  ],

  v2_peshoy: [
    {
      startSec: 0.5,
      endSec: 9.8,
      line1: "FarmLens بيعتمد على كاميرات بتراقب الأمراض الحيوية",
      line2: "الموجودة على النبتة أو على ورقة النبات",
    },
    {
      startSec: 10.2,
      endSec: 17.8,
      line1: "الكاميرا بتشتغل عبر Raspberry Pi",
      line2: "وبتوصلنا على التطبيق المحلي مباشرة",
    },
    {
      startSec: 18.2,
      endSec: 31.8,
      line1: "الكاميرا مثبّتة في أعلى مكان بالحقل على عمود أو شجرة",
      line2: "بتصوّر النبات وتبعت النتيجة فورًا على التطبيق",
      highlights: [{ text: "التطبيق", tone: "emerald" }],
    },
  ],

  v2_s3: [
    {
      startSec: 0.3,
      endSec: 7.5,
      line1: "وحدة ESP32 بتقيس رطوبة التربة على عمقين — سطحي وعميق —",
      line2: "مع عداد تدفق فعلي وتبعتها محليًا لقاعدة SQLite",
      highlights: [
        { text: "عمقين", tone: "water" },
        { text: "عداد تدفق", tone: "water" },
      ],
    },
    {
      startSec: 8.0,
      endSec: 14.5,
      line1: "الأهم: النظام بيتصرف إزاي وقت العطل؟ تعالوا نجرب لايف!",
    },
    {
      startSec: 15.0,
      endSec: 26.5,
      line1: "أول ما العدسة تتغبّش، بوابة الجودة بترفض التخمين",
      line2: "وبتطلب تنظيف العدسة وإعادة التصوير فورًا",
      highlights: [{ text: "بترفض التخمين", tone: "amber" }],
    },
    {
      startSec: 27.0,
      endSec: 39.5,
      line1: "ولو الحساس اتفصل… مفيش 50% وهمية! الحالة: غير متاح",
      line2: "والكاميرا بتفضل تراقب الورقة لوحدها بدون خلط",
      highlights: [
        { text: "50%", tone: "crimson" },
        { text: "غير متاح", tone: "amber" },
      ],
    },
  ],

  v2_s4: [
    {
      startSec: 0.4,
      endSec: 9.5,
      line1: "تطبيق FarmLens v0.3.0 بيكتشف الـ Pi تلقائيًا بدون كتابة IP",
      line2: "واجهة عربي وإنجليزي، وضع نهاري وليلي، وبث حي وفحص فوري",
      highlights: [{ text: "v0.3.0", tone: "emerald" }],
    },
    {
      startSec: 10.0,
      endSec: 19.5,
      line1: "مع سجل زمني بأعلى 3 توقعات — والتوجيه الصوتي عبر Piper TTS",
      line2: "اسمعوا معايا الصوت العربي الأوفلاين:",
      highlights: [{ text: "Piper TTS", tone: "emerald" }],
    },
    {
      startSec: 20.0,
      endSec: 30.8,
      line1: "[تشغيل التوجيه الصوتي العربي المحلي — Piper TTS]",
      line2: "صوت عربي واضح في قلب الغيط بدون إنترنت!",
      highlights: [{ text: "Piper TTS", tone: "emerald" }],
    },
    {
      startSec: 31.2,
      endSec: 40.5,
      line1: "علامة واضحة: حقيقي أم محاكاة، والقرار إرشادي فقط",
      line2: "ذكاء أمين في جيب كل مزارع. شكرًا لحضراتكم.",
      highlights: [{ text: "إرشادي فقط", tone: "amber" }],
    },
  ],
};
