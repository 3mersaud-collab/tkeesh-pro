/*
 * تكييش — صفحة الأسئلة الشائعة الكاملة (الثقة المصرفية الفاتحة)
 * الأساس العلمي: معالجة الاعتراضات تخفض قلق المعاملة وترفع التحويل (Baymard)
 */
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
import { HelpCircle } from "lucide-react";
import { Link } from "wouter";

const FAQ_GROUPS: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: "عن الخدمة والعملية",
    items: [
      {
        q: "كيف تتم عملية التكييش؟",
        a: "ثلاث خطوات: 1) تتواصل معنا عبر واتساب وتحدد المبلغ والتطبيق. 2) نرسل لك رابط شراء منتج من متجر معتمد (جرير، اكسترا، نون) وتشتريه من تطبيق التقسيط. 3) نبيع المنتج فوراً ونحوّل لك الصافي في حسابك البنكي خلال ساعة.",
      },
      {
        q: "كم يستغرق وقت التحويل؟",
        a: "في الغالب خلال ساعة واحدة فقط من إتمام عملية الشراء. في حالات نادرة قد يمتد حتى 3 ساعات كحد أقصى بسبب المتاجر أو البنوك — وإذا تجاوزنا الساعة نعوّضك 25 ريال عن كل ساعة تأخير حسب الشروط.",
      },
      {
        q: "ما هي تطبيقات التقسيط المتاحة؟",
        a: "جميع تطبيقات التقسيط في السعودية: تابي (tabby)، تمارا (tamara)، مدفوع (Madfu)، إمكان (Emkan)، كوارا (Quara)، ومورا (Mora). النسبة تختلف قليلاً بين التطبيقات حسب المتاجر المدعومة.",
      },
      {
        q: "هل يمكن تكييش نقاط المكافآت؟",
        a: "نعم، نكيّش نقاط قطاف STC، مكافأة الراجحي، نقاطي موبايلي، أكثر، لك SNB، والفرسان وغيرها. تواصل معنا عبر واتساب لمعرفة النسبة الحالية لنقاطك.",
      },
      {
        q: "هل فيه حد أدنى أو أقصى للمبلغ؟",
        a: "الحد الأدنى 500 ريال، والحد الأقصى يعتمد على حدك المتاح في تطبيق التقسيط — نفذنا عمليات تصل إلى 50,000 ريال وأكثر.",
      },
    ],
  },
  {
    group: "النسب والأرقام",
    items: [
      {
        q: "كم ياخذ تكييش تابي؟",
        a: "النسبة تعتمد على المبلغ ومدة التقسيط — حاسبة التكييش تعطيك الرقم المتوقع بشفافية قبل ما ترسل أي رسالة، والرقم النهائي يتأكد لك عبر الواتساب قبل أي التزام.",
      },
      {
        q: "كم ياخذ تكييش تمارا؟",
        a: "نفس آلية تابي: النسبة تتغير حسب المبلغ وعدد الدفعات. جرب الحاسبة وشف الصافي المتوقع فوراً، ثم أرسل النتيجة لنا عبر واتساب ونأكد لك الرقم النهائي خلال دقائق.",
      },
      {
        q: "ليش الحاسبة تعطي نطاق مو رقم ثابت؟",
        a: "لأن سعر البيع الفعلي للمنتج يتحدد لحظة التنفيذ حسب السوق. نلتزم بالشفافية: لا نعدك برقم ثابت مضمون — هذا لا يجوز شرعاً حسب اجتهادنا والله أعلم — لكن النطاق المعروض مقارب جداً للواقع بخبرتنا.",
      },
      {
        q: "هل فيه رسوم مخفية؟",
        a: "لا. كل الأرقام معروضة في الحاسبة قبل ما تبدأ: مبلغ البيع (86%)، الرسوم الإدارية (10% من البيع)، والدفعة الأولى (25% إذا تكفلنا فيها). ما تدفع أي شيء غير موضح مسبقاً.",
      },
    ],
  },
  {
    group: "الأمان والثقة",
    items: [
      {
        q: "هل التكييش آمن وموثوق؟",
        a: "نعم. أنت تشتري منتجاً حقيقياً من متجر معتمد باسمك، والتحويل يصلك مباشرة في حسابك البنكي. نتعامل بخبرة سنوات في السوق السعودي مع آلاف العمليات، والشفافية الكاملة في الأرقام أساس تعاملنا.",
      },
      {
        q: "ما هي الضمانات المقدمة؟",
        a: "أربعة التزامات: أفضل نسبة في السوق، التحويل خلال ساعة (مع تعويض 25 ريال لكل ساعة تأخير)، شفافية كاملة بدون رسوم مخفية، وإلغاء الطلب بدون رسوم إذا حصلت مشكلة تقنية قبل الشراء.",
      },
      {
        q: "هل يؤثر التكييش على حسابي في التطبيق؟",
        a: "لا، طالما تلتزم بسداد الأقساط في مواعيدها. عملية الشراء نفسها عملية عادية تماماً من متجر معتمد — بل الالتزام المنتظم غالباً يرفع حدك مع الوقت.",
      },
      {
        q: "هل بياناتي محمية؟",
        a: "نعم. لا نطلب منك أي بيانات حساسة مثل كلمات المرور أو رموز التحقق — راجع سياسة الخصوصية للتفاصيل الكاملة. التواصل كله عبر واتساب الرسمي.",
      },
    ],
  },
];

const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="الأسئلة الشائعة عن التكييش — كل اللي تحتاج تعرفه | تكييش"
        description="إجابات صريحة عن أكثر الأسئلة تكراراً حول التكييش: كم ياخذ تكييش تابي وتمارا؟ كيف تتم العملية؟ كم يستغرق التحويل؟ وما هي الضمانات؟"
        path="/faq"
        pageName="faq"
        jsonLd={jsonLd}
      />
      <Header />
      <FloatingWhatsApp />

      <section className="pt-28 md:pt-36 pb-12 bg-ice text-center relative overflow-hidden">
        <img
          src="/manus-storage/tkeesh-pattern_cc634029.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />
        <div className="container relative max-w-2xl">
          <span className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-1.5 text-sm font-semibold text-trust shadow-sm mb-5">
            <HelpCircle className="w-4 h-4 text-cta" />
            مركز المساعدة
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-trust leading-snug mb-4">الأسئلة الشائعة</h1>
          <p className="text-lg text-foreground/70 leading-8">
            إجابات صريحة ومباشرة — وإذا سؤالك مو موجود، الواتساب مفتوح 24/7 ونرد خلال دقائق.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-white">
        <div className="container max-w-3xl space-y-12">
          {FAQ_GROUPS.map((group, gi) => (
            <div key={gi}>
              <h2 className="text-xl md:text-2xl font-bold text-trust mb-5">{group.group}</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {group.items.map((f, i) => (
                  <AccordionItem
                    key={i}
                    value={`g${gi}-${i}`}
                    className="bg-ice rounded-2xl border border-border px-5 data-[state=open]:border-cta/40"
                  >
                    <AccordionTrigger className="text-right font-bold text-trust hover:no-underline py-4">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/75 leading-7 pb-5">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}

          <div className="text-center bg-ice rounded-3xl border border-border p-8">
            <h2 className="text-2xl font-bold text-trust mb-3">سؤالك مو موجود؟</h2>
            <p className="text-foreground/70 mb-6">اسألنا مباشرة — نرد خلال دقائق على مدار الساعة.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <WhatsAppButton
                message="السلام عليكم، عندي سؤال عن التكييش"
                tracking={{ location: "faq_cta", page: "faq" }}
                size="lg"
              >
                اسأل عبر واتساب
              </WhatsAppButton>
              <Link
                href="/calculator"
                className="inline-flex items-center px-8 py-4 rounded-full border-2 border-trust text-trust font-semibold hover:bg-trust-light transition-colors"
              >
                جرب الحاسبة
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
