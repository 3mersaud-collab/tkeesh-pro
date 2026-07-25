/*
 * تكييش — الصفحة الرئيسية (الثقة المصرفية الفاتحة)
 * الأساس العلمي: Hero أحادي التركيز — سؤال + CTA واتساب فقط (قانون هيك)،
 * الحاسبة قسم مستقل بعده (فكرة واحدة لكل شاشة = تحميل معرفي أدنى)،
 * CTA أخضر واحد بارز (فون ريستورف)، عناصر ثقة قرب كل CTA (Baymard)،
 * شرح كل ريال (شفافية = ثقة)، أسئلة شائعة تعالج الاعتراضات (تخفيض قلق المعاملة)
 */
import Calculator from "@/components/Calculator";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Seo from "@/components/Seo";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  Clock,
  Crown,
  Eye,
  HandCoins,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Timer,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Link } from "wouter";

const FAQS = [
  {
    q: "كم ياخذ تكييش تابي؟",
    a: "النسبة تعتمد على المبلغ ومدة التقسيط — والحاسبة فوق تعطيك الرقم المتوقع بشفافية قبل ما ترسل أي رسالة. تواصل معنا عبر الواتساب لتثبيت النسبة الدقيقة حسب طلبك.",
  },
  {
    q: "كم ياخذ تكييش تمارا؟",
    a: "نفس آلية تابي: النسبة تتغير حسب المبلغ وعدد الدفعات. جرب الحاسبة وشف الصافي المتوقع فوراً، ثم أرسل النتيجة لنا عبر واتساب ونأكد لك الرقم النهائي خلال دقائق.",
  },
  {
    q: "كيف تتم عملية التكييش؟",
    a: "ثلاث خطوات: 1) تتواصل معنا عبر واتساب وتحدد المبلغ والتطبيق. 2) نرسل لك رابط شراء من متجر معتمد (جرير، اكسترا، نون) وتشتري المنتج من التطبيق. 3) نحوّل لك الكاش في حسابك البنكي خلال ساعة من إتمام الشراء.",
  },
  {
    q: "هل التكييش آمن وموثوق؟",
    a: "نعم. أنت تشتري منتجاً حقيقياً من متجر معتمد باسمك، والتحويل يصلك مباشرة في حسابك البنكي. نتعامل بخبرة سنوات في السوق السعودي مع آلاف العمليات، والشفافية الكاملة في الأرقام هي أساس تعاملنا — تعرف كل ريال وين راح قبل ما تبدأ.",
  },
  {
    q: "ما هي الضمانات المقدمة؟",
    a: "نلتزم لك بأربعة أشياء: أفضل نسبة في السوق، التحويل خلال ساعة واحدة من إتمام الشراء (وإذا تأخرنا نعوّضك 25 ريال عن كل ساعة تأخير حسب شروطنا)، شفافية كاملة بدون رسوم مخفية، وإلغاء الطلب بدون أي رسوم إذا حصلت مشكلة تقنية قبل الشراء.",
  },
  {
    q: "كم يستغرق وقت التحويل؟",
    a: "في الغالب خلال ساعة واحدة فقط من إتمام عملية الشراء. في حالات نادرة قد يمتد حتى 3 ساعات كحد أقصى بسبب المتاجر أو البنوك.",
  },
  {
    q: "ما هي تطبيقات التقسيط المتاحة؟",
    a: "نكيّش من جميع تطبيقات التقسيط في السعودية: تابي، تمارا، مدفوع، إمكان، كوارا، ومورا. كل تطبيق له نسبة مختلفة حسب مدة التقسيط — الحاسبة تعطيك تقديراً فورياً لأي منها.",
  },
  {
    q: "هل يمكن تكييش نقاط المكافآت؟",
    a: "نعم، نكيّش نقاط قطاف STC، مكافأة الراجحي، نقاطي موبايلي، أكثر، لك SNB، والفرسان وغيرها. تواصل معنا عبر واتساب لمعرفة النسبة الحالية لنقاطك.",
  },
  {
    q: "هل فيه حد أدنى أو أقصى للمبلغ؟",
    a: "الحد الأدنى 500 ريال، والحد الأقصى يعتمد على حدك المتاح في تطبيق التقسيط — نقدر نكيّش مبالغ تصل إلى 50,000 ريال وأكثر.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="تكييش — نكيّشها لك | تحويل رصيد تابي وتمارا ومدفوع إلى كاش فوري"
        description="حوّل رصيدك في تابي وتمارا ومدفوع إلى سيولة نقدية في حسابك خلال ساعة. احسب المبلغ بشفافية كاملة قبل ما تبدأ — خدمة موثوقة في السعودية متاحة 24/7."
        path="/"
        pageName="home"
        jsonLd={faqJsonLd}
      />
      <Header />
      <FloatingWhatsApp />

      {/* ===== Hero غير متماثل: نص يمين + حاسبة يسار ===== */}
      <section
        className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-16"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.975 0.008 240) 0%, oklch(1 0 0) 100%)",
        }}
      >
        <img
          src="/manus-storage/tkeesh-pattern_cc634029.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div className="relative text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-1.5 text-sm font-semibold text-trust shadow-sm mb-7">
            <span className="relative w-2.5 h-2.5 rounded-full bg-cta pulse-dot" />
            متاحين الآن — نرد خلال دقائق
          </span>
          <h1 className="text-[2.5rem] leading-[1.18] md:text-6xl md:leading-[1.15] font-bold text-trust mb-6">
            محتاج سيولة اليوم؟
            <br />
            <span className="text-cta">رصيدك في التقسيط</span>
            <br />
            يتحوّل كاش خلال ساعة
          </h1>
          <p className="text-lg md:text-xl text-foreground/65 leading-8 mb-10 max-w-xl mx-auto">
            من تابي وتمارا ومدفوع وجميع تطبيقات التقسيط — بشفافية كاملة تعرف فيها كل ريال
            وين راح <strong className="text-trust">قبل ما تلتزم بشيء</strong>.
          </p>
          <WhatsAppButton
            message="السلام عليكم، أبي أكيّش"
            tracking={{ location: "hero", page: "home" }}
            size="lg"
            className="text-lg md:text-xl px-10 md:px-14 py-6 shadow-[0_12px_40px_oklch(0.64_0.17_152/0.35)]"
          >
            كيّشها الآن — واتساب
          </WhatsAppButton>
          <p className="mt-5 text-sm text-foreground/55 font-medium">
            نرد خلال دقائق · بدون دفع مقدم · التحويل خلال ساعة
          </p>
        </div>
        <a
          href="#calculator"
          className="absolute bottom-5 inset-x-0 mx-auto w-fit flex flex-col items-center gap-1 text-trust/60 hover:text-trust transition-colors text-xs font-semibold"
        >
          احسب مبلغك بنفسك
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </section>

      {/* ===== قسم الحاسبة المستقل — فكرة واحدة: احسبها بنفسك ===== */}
      <section id="calculator" className="py-16 md:py-24 bg-ice">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-sm font-bold text-trust/70 tracking-wide">حاسبة السيولة</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-4">
              احسبها بنفسك — قبل ما ترسل أي رسالة
            </h2>
            <p className="text-foreground/70 leading-7">
              اختر التطبيق والمبلغ وعدد الدفعات، وشف بالضبط كم يوصل حسابك. نفس المعادلة
              اللي نحسب فيها طلبك الحقيقي.
            </p>
          </div>
          <div className="max-w-[560px] mx-auto">
            <Calculator page="home" compact />
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8">
            {[
              { icon: Timer, text: "التحويل خلال ساعة" },
              { icon: ShieldCheck, text: "شراء حقيقي من متاجر معتمدة" },
              { icon: Eye, text: "شفافية كاملة بالأرقام" },
            ].map((t, i) => (
              <span key={i} className="flex items-center gap-2 text-sm font-medium text-foreground/70">
                <t.icon className="w-4.5 h-4.5 text-trust" />
                {t.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== شريط الأرقام ===== */}
      <section className="border-y border-border bg-white">
        <div className="container py-8 md:py-10 grid grid-cols-3 gap-3 md:gap-4 text-center">
          {[
            { num: "+5,000", label: "عملية تكييش ناجحة" },
            { num: "60 دقيقة", label: "متوسط وقت التحويل" },
            { num: "24/7", label: "متاحين طوال الأسبوع" },
          ].map((s, i) => (
            <div key={i}>
              <p className="text-xl md:text-3xl font-bold text-trust tabular-nums">{s.num}</p>
              <p className="text-[11px] md:text-sm text-muted-foreground mt-1 leading-4">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== بصمة العلامة: شلال الأرقام الشفاف — "نوريك الحساب قبل الكلام" ===== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <span className="text-sm font-bold text-trust/70 tracking-wide">شفافية قبل الرسالة</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-4">
              نوريك الحساب قبل الكلام — مثال حقيقي على 5,000 ريال
            </h2>
            <p className="text-foreground/70 leading-7">
              هذا بالضبط اللي يصير على مبلغك، رقم برقم. نفس المعادلة اللي تشوفها هنا هي اللي
              تشتغل في الحاسبة — ما فيه أرقام مخفية ولا مفاجآت بعد الاتفاق.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-0 md:gap-0 rounded-3xl border border-border overflow-hidden bg-ice/50">
            {[
              { label: "رصيدك في التطبيق", value: "5,000", sub: "ريال — المبلغ اللي تكيّشه", sign: "" },
              { label: "قيمة البيع الفعلية", value: "4,300", sub: "86% — سعر بيع المنتج بالسوق", sign: "−700" },
              { label: "الرسوم الإدارية", value: "430", sub: "10% من مبلغ الرصيد", sign: "−430" },
              { label: "الصافي يوصل حسابك", value: "2,516 – 3,075", sub: "خلال ساعة من إتمام الشراء", sign: "", final: true },
            ].map((step, i) => (
              <div
                key={i}
                className={cn(
                  "relative p-6 md:p-7 border-b md:border-b-0 md:border-l border-border last:border-0",
                  step.final && "bg-trust text-white"
                )}
              >
                <span
                  className={cn(
                    "text-xs font-bold rounded-full w-6 h-6 inline-flex items-center justify-center mb-3 tabular-nums",
                    step.final ? "bg-white/15 text-white" : "bg-trust-light text-trust"
                  )}
                >
                  {i + 1}
                </span>
                <p className={cn("text-sm font-semibold mb-2", step.final ? "text-white/80" : "text-foreground/60")}>
                  {step.label}
                </p>
                <p className={cn("text-2xl md:text-[1.7rem] font-bold tabular-nums leading-tight", step.final ? "text-white" : "text-trust")}>
                  {step.value}
                  <span className={cn("text-sm font-semibold mr-1", step.final ? "text-white/70" : "text-muted-foreground")}>ريال</span>
                </p>
                <p className={cn("text-xs mt-2 leading-5", step.final ? "text-white/70" : "text-muted-foreground")}>{step.sub}</p>
                {i < 3 && (
                  <ArrowLeft className="hidden md:block absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 text-trust/40 bg-white rounded-full p-1 border border-border z-10" />
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-6">
            * أرقام تقريبية للتوضيح على تقسيط 4 دفعات — النطاق النهائي يعتمد على التطبيق وعدد الدفعات، والحاسبة تعطيك رقمك الدقيق فوراً. لا يوجد ضمان أو سعر ثابت: هذا لا يجوز شرعاً حسب اجتهادنا والله أعلم.
          </p>
        </div>
      </section>

      {/* ===== الخدمات ===== */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mb-12">
            <span className="text-sm font-bold text-trust/70 tracking-wide">خدمات التكييش</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-4">
              اختر تطبيقك — والباقي علينا
            </h2>
            <p className="text-foreground/70 leading-7">
              نغطي جميع تطبيقات التقسيط في السعودية بنفس السرعة ونفس الشفافية. كل خدمة لها
              صفحة كاملة تشرح لك التفاصيل خطوة بخطوة.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                href: "/takyeesh-tabby",
                title: "تكييش تابي",
                badge: "الأكثر طلباً",
                badgeClass: "bg-amberbadge/15 text-amberbadge",
                desc: "حوّل رصيدك في تابي إلى كاش فوري في حسابك خلال ساعة — أفضل نسبة في السوق السعودي.",
                icon: Wallet,
              },
              {
                href: "/cash-tamara",
                title: "كاش تمارا",
                badge: "حد يصل 50,000",
                badgeClass: "bg-trust-light text-trust",
                desc: "رصيد تمارا يتحول سيولة نقدية بتقسيط مريح يصل إلى 24 شهر — موافقة فورية بدون كفيل.",
                icon: HandCoins,
              },
              {
                href: "/takyeesh-madfu",
                title: "كاش مدفوع",
                badge: "سعودي مرخص من ساما",
                badgeClass: "bg-cta/10 text-cta",
                desc: "تطبيق سعودي 100% مرخص من البنك المركزي — نفس السرعة والموثوقية وأفضل نسبة.",
                icon: BadgeCheck,
              },
            ].map((s, i) => (
              <Link
                key={i}
                href={s.href}
                className={cn(
                  "group bg-white rounded-2xl border border-border p-6 md:p-7 transition-all duration-200",
                  "hover:shadow-[0_8px_32px_oklch(0.42_0.13_255/0.12)] hover:border-cta/40 hover:-translate-y-1"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="w-12 h-12 rounded-xl bg-trust-light flex items-center justify-center">
                    <s.icon className="w-6 h-6 text-trust" />
                  </span>
                  <span className={cn("text-xs font-bold px-3 py-1 rounded-full", s.badgeClass)}>
                    {s.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-trust mb-2">{s.title}</h3>
                <p className="text-sm text-foreground/70 leading-6 mb-4">{s.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-trust group-hover:gap-2.5 transition-all">
                  التفاصيل الكاملة
                  <ArrowLeft className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== كيف يعمل — خط زمني ===== */}
      <section className="py-16 md:py-24 bg-ice">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-bold text-trust/70 tracking-wide">كيف يعمل التكييش</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-4">
              ثلاث خطوات — وسيولتك في حسابك
            </h2>
            <p className="text-foreground/70 leading-7 mb-10 max-w-lg">
              العملية كلها شراء حقيقي من متاجر معتمدة (جرير، اكسترا، نون) — بدون أوراق، بدون
              كفيل، وبدون أي تعقيد.
            </p>

            <div className="space-y-0">
              {[
                {
                  icon: MessageCircle,
                  title: "تواصل معنا عبر واتساب",
                  desc: "أرسل المبلغ المطلوب والتطبيق اللي تبي تكيّش منه — أو أرسل نتيجة الحاسبة مباشرة. نرد عليك خلال دقائق.",
                },
                {
                  icon: ShoppingBag,
                  title: "تشتري المنتج من متجر معتمد",
                  desc: "نرسل لك رابط منتج من متجر معتمد يناسب مبلغك، وتشتريه من تطبيق التقسيط بخطوات عادية تماماً.",
                },
                {
                  icon: Wallet,
                  title: "الكاش يوصل حسابك خلال ساعة",
                  desc: "بعد إتمام الشراء نحوّل لك الصافي المتفق عليه مباشرة في حسابك البنكي — وإذا تأخرنا نعوّضك.",
                },
              ].map((step, i) => (
                <div key={i} className="relative flex gap-5 pb-10 last:pb-0">
                  {i < 2 && (
                    <span className="absolute right-[23px] top-14 bottom-0 w-px bg-trust/20" aria-hidden="true" />
                  )}
                  <span className="w-12 h-12 rounded-full bg-white border-2 border-trust/30 flex items-center justify-center shrink-0 shadow-sm">
                    <step.icon className="w-5.5 h-5.5 text-trust" />
                  </span>
                  <div className="pt-1">
                    <p className="flex items-center gap-2 text-lg font-bold text-trust mb-1.5">
                      <span className="text-xs font-bold text-white bg-trust rounded-full w-5.5 h-5.5 flex items-center justify-center tabular-nums">
                        {i + 1}
                      </span>
                      {step.title}
                    </p>
                    <p className="text-sm text-foreground/70 leading-6 max-w-md">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/manus-storage/tkeesh-steps_038ee62e.png"
              alt="مراحل تحويل رصيد التقسيط إلى كاش: محادثة ثم شراء ثم تحويل بنكي"
              className="w-full rounded-3xl shadow-[0_12px_48px_oklch(0.42_0.13_255/0.15)]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ===== التطبيقات المدعومة ===== */}
      <section className="py-14 border-b border-border bg-white">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-trust mb-3">نكيّش من جميع تطبيقات التقسيط</h2>
          <p className="text-foreground/60 text-sm mb-8">وكذلك نقاط المكافآت: قطاف، مكافأة الراجحي، نقاطي، أكثر، لك، الفرسان</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["تابي", "tabby"],
              ["تمارا", "tamara"],
              ["مدفوع", "Madfu"],
              ["إمكان", "Emkan"],
              ["كوارا", "Quara"],
              ["مورا", "Mora"],
            ].map(([ar, en]) => (
              <span
                key={en}
                className="px-5 py-2.5 rounded-full bg-ice border border-border text-sm font-semibold text-trust"
              >
                {ar} <span className="text-muted-foreground font-normal text-xs">({en})</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== لماذا تكييش + صورة الثقة ===== */}
      <section className="py-16 md:py-24">
        <div className="container grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src="/manus-storage/tkeesh-trust_18e4c3d0.png"
              alt="درع أمان يرمز لموثوقية خدمة تكييش"
              className="w-full max-w-md mx-auto rounded-3xl"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-sm font-bold text-trust/70 tracking-wide">ليش تكيّش معنا؟</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-8">
              الشفافية مو شعار — هي طريقة شغلنا
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  icon: TrendingUp,
                  title: "أفضل نسبة في السوق",
                  desc: "نسبنا محسوبة ومعلنة في الحاسبة — قارن بنفسك قبل ما تقرر.",
                },
                {
                  icon: Clock,
                  title: "تحويل خلال ساعة",
                  desc: "وإذا تأخرنا عن الساعة نعوّضك 25 ريال عن كل ساعة تأخير.",
                },
                {
                  icon: Eye,
                  title: "كل ريال تعرف وين راح",
                  desc: "الحاسبة تفصّل لك البيع والرسوم والدفعة الأولى قبل أي التزام.",
                },
                {
                  icon: ShieldCheck,
                  title: "شراء حقيقي وآمن",
                  desc: "منتجات حقيقية من متاجر معتمدة باسمك — لا قروض ولا التفاف.",
                },
              ].map((f, i) => (
                <div key={i} className="flex gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-trust-light flex items-center justify-center shrink-0">
                    <f.icon className="w-5.5 h-5.5 text-trust" />
                  </span>
                  <div>
                    <h3 className="font-bold text-trust mb-1">{f.title}</h3>
                    <p className="text-sm text-foreground/70 leading-6">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== برنامج الولاء ===== */}
      <section className="py-16 md:py-20 bg-trust text-white overflow-hidden">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <span className="text-sm font-bold text-[oklch(0.85_0.12_152)]">برنامج الولاء</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">كل ما كيّشت أكثر — خصمك يكبر ويبقى</h2>
            <p className="text-white/70 leading-7">
              الخصم اللي توصل له يثبت لك مدى الحياة على كل طلباتك القادمة.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Sparkles, title: "البداية", desc: "الطلب الأول — بالسعر العادي وبنفس الشفافية الكاملة." },
              { icon: Star, title: "عميل مميز", desc: "الطلب الثاني والثالث — خصم على الرسوم الإدارية." },
              { icon: Crown, title: "VIP — فوق هام السحب", desc: "الطلب الرابع وما بعده — أقوى خصم، ويثبت للأبد." },
            ].map((tier, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-2xl p-6 border transition-all",
                  i === 2
                    ? "bg-white/10 border-[oklch(0.85_0.12_152)]/40 shadow-[0_0_32px_oklch(0.64_0.17_152/0.2)]"
                    : "bg-white/5 border-white/15"
                )}
              >
                <tier.icon className={cn("w-8 h-8 mb-4", i === 2 ? "text-[oklch(0.85_0.12_152)]" : "text-white/70")} />
                <h3 className="text-lg font-bold mb-2">{tier.title}</h3>
                <p className="text-sm text-white/70 leading-6">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== الأسئلة الشائعة ===== */}
      <section className="py-16 md:py-24 bg-ice">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-sm font-bold text-trust/70 tracking-wide">الأسئلة الشائعة</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-3">كل اللي تبي تعرفه قبل ما تبدأ</h2>
            <p className="text-foreground/60 text-sm">إجابات صريحة على أكثر الأسئلة تكراراً</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white rounded-2xl border border-border px-5 data-[state=open]:border-cta/40 data-[state=open]:shadow-sm"
              >
                <AccordionTrigger className="text-right font-bold text-trust hover:no-underline py-4">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/75 leading-7 pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ===== CTA أخير ===== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-trust mb-4">جاهز تكيّش؟</h2>
          <p className="text-foreground/70 leading-7 mb-8">
            احسبها بالحاسبة، أرسل النتيجة، واستلم الكاش خلال ساعة — متاحين 24/7 ونرد خلال دقائق.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <WhatsAppButton
              message="السلام عليكم، أبي أكيّش"
              tracking={{ location: "final_cta", page: "home" }}
              size="lg"
            >
              كيّشها الآن — واتساب
            </WhatsAppButton>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-trust text-trust font-semibold hover:bg-trust-light transition-colors"
            >
              احسبها أول
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
