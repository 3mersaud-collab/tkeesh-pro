/*
 * تكييش — صفحة الحاسبة الكاملة (الثقة المصرفية الفاتحة)
 * الأساس العلمي: شرح مفصل يعالج قلق المعاملة (Baymard)، شفافية = إقناع (Cialdini authority + liking)،
 * أمثلة رقمية ملموسة (Concrete > Abstract processing fluency)
 */
import Calculator from "@/components/Calculator";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Seo from "@/components/Seo";
import WhatsAppButton from "@/components/WhatsAppButton";
import { calculate, fmt } from "@/lib/calc";
import { CheckCircle2, Eye, Lightbulb, Scale, Timer, Zap } from "lucide-react";

const example = calculate(5000);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "حاسبة التكييش",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  inLanguage: "ar",
  url: "https://www.tkeesh.me/calculator",
  offers: { "@type": "Offer", price: "0", priceCurrency: "SAR" },
  description: "حاسبة تفاعلية مجانية تحسب الصافي المتوقع من تكييش رصيد تابي وتمارا ومدفوع قبل بدء العملية.",
};

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="حاسبة التكييش — احسب سيولتك من تابي وتمارا ومدفوع | تكييش"
        description="حاسبة تفاعلية تعرض لك بالضبط كم يوصل حسابك من تكييش رصيد تابي وتمارا ومدفوع: مبلغ البيع، الرسوم، الدفعة الأولى، والصافي المتوقع — بشفافية كاملة قبل ما تبدأ."
        path="/calculator"
        pageName="calculator"
        jsonLd={jsonLd}
      />
      <Header />
      <FloatingWhatsApp />

      {/* Hero الحاسبة */}
      <section className="pt-28 md:pt-36 pb-14 bg-ice relative overflow-hidden">
        <img
          src="/manus-storage/tkeesh-pattern_cc634029.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />
        <div className="container relative grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-1.5 text-sm font-semibold text-trust shadow-sm mb-5">
              <Zap className="w-4 h-4 text-cta" />
              حاسبة تفاعلية — تحديث لحظي
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-trust leading-snug mb-5">
              اعرف كم يوصل حسابك
              <br />
              <span className="text-cta">قبل ما ترسل أي رسالة</span>
            </h1>
            <p className="text-lg text-foreground/70 leading-8 mb-7 max-w-lg">
              أدخل المبلغ وعدد الدفعات، وشف بالتفصيل: مبلغ البيع، الرسوم الإدارية، الدفعة
              الأولى، والصافي المتوقع — من تابي وتمارا ومدفوع وجميع تطبيقات التقسيط.
            </p>
            <div className="space-y-3.5">
              {[
                { icon: Eye, title: "شفافية كاملة", desc: "تعرف بالضبط كم بتستلم قبل ما تبدأ — بدون مفاجآت ولا رسوم مخفية." },
                { icon: Timer, title: "توفير وقت", desc: "بدل ما تسأل وتنتظر الرد، احسب سيولتك بثانية واحدة وأرسل النتيجة جاهزة." },
                { icon: Scale, title: "مطابقة للواقع", desc: "الأرقام مبنية على خبرتنا الفعلية في السوق السعودي — مو أرقام تسويقية." },
              ].map((f, i) => (
                <div key={i} className="flex gap-3.5 bg-white/80 rounded-2xl border border-border p-4">
                  <span className="w-10 h-10 rounded-xl bg-cta/10 flex items-center justify-center shrink-0">
                    <f.icon className="w-5 h-5 text-cta" />
                  </span>
                  <div>
                    <h3 className="font-bold text-trust text-sm mb-0.5">{f.title}</h3>
                    <p className="text-sm text-foreground/70 leading-6">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Calculator page="calculator" />
          </div>
        </div>
      </section>

      {/* شرح المعادلة بالتفصيل */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-sm font-bold text-cta">فاهم وين تروح فلوسك؟</span>
            <h2 className="text-3xl md:text-4xl font-bold text-trust mt-2 mb-4">شرح المعادلة — خطوة بخطوة</h2>
            <p className="text-foreground/70 leading-7">
              مثال حقيقي على مبلغ {fmt(example.purchase)} ريال — نفس الأرقام اللي تشوفها في الحاسبة:
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                n: "1",
                title: `تشتري منتجاً بقيمة ${fmt(example.purchase)} ريال من رصيدك`,
                desc: "نرسل لك رابط منتج من متجر معتمد (جرير، اكسترا، نون) وتشتريه من تطبيق التقسيط. هذا شراء حقيقي 100% باسمك — مو قرض ولا التفاف.",
              },
              {
                n: "2",
                title: `المنتج ينباع فوراً بـ ${fmt(example.sell)} ريال (86% من قيمته)`,
                desc: "أي منتج جديد ينزل سعره لحظة خروجه من المتجر — هذا سعر السوق الفعلي لإعادة البيع الفوري، وهو أساس كل عمليات التكييش في السوق.",
              },
              {
                n: "3",
                title: `الرسوم الإدارية ${fmt(example.adminFee)} ريال (10% من مبلغ البيع)`,
                desc: "هذي رسوم خدمتنا كاملة: البحث عن أفضل منتج وأفضل سعر بيع، وإدارة العملية من أولها لآخرها، والتحويل السريع لحسابك.",
              },
              {
                n: "4",
                title: `الدفعة الأولى ${fmt(example.firstPayment)} ريال (25%) — عليك أو علينا؟`,
                desc: `تطبيقات التقسيط تطلب دفعة أولى عند الشراء. عندك خياران: تدفعها بنفسك ويوصلك ${fmt(example.netOnYou)} ريال، أو نتكفل فيها عنك وتنخصم من الصافي فيوصلك ${fmt(example.netOnUs)} ريال — أنت اللي تختار.`,
              },
              {
                n: "5",
                title: `الصافي المتوقع: من ${fmt(example.rangeMin)} إلى ${fmt(example.rangeMax)} ريال`,
                desc: "النطاق يعتمد على سعر البيع الفعلي للمنتج وقت التنفيذ. نلتزم لك بالشفافية: الرقم النهائي يتأكد لك في الواتساب قبل ما تشتري أي شيء.",
              },
            ].map((step) => (
              <div key={step.n} className="flex gap-5 bg-ice rounded-2xl border border-border p-5 md:p-6">
                <span className="w-10 h-10 rounded-full bg-trust text-white font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {step.n}
                </span>
                <div>
                  <h3 className="font-bold text-trust mb-1.5 leading-snug">{step.title}</h3>
                  <p className="text-sm text-foreground/75 leading-7">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-amberbadge/10 border border-amberbadge/30 rounded-2xl p-5 flex gap-4">
            <Lightbulb className="w-6 h-6 text-amberbadge shrink-0 mt-0.5" />
            <p className="text-sm leading-7 text-foreground/80">
              <strong>تنويه مهم:</strong> الأرقام تقريبية مقاربة للواقع حسب خبراتنا في السوق. لا
              يوجد ضمان أو سعر ثابت — هذا لا يجوز شرعاً حسب اجتهادنا والله أعلم. الرقم النهائي
              يتأكد لك عبر الواتساب قبل بدء العملية.
            </p>
          </div>

          <div className="mt-10 text-center">
            <WhatsAppButton
              message="السلام عليكم، حسبت المبلغ بالحاسبة وأبي أأكد النسبة الدقيقة"
              tracking={{ location: "calc_explainer", page: "calculator" }}
              size="lg"
            >
              أكّد النسبة الدقيقة — واتساب
            </WhatsAppButton>
            <p className="text-sm text-muted-foreground mt-3 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cta" />
              نرد خلال دقائق — والرقم النهائي قبل أي التزام
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
