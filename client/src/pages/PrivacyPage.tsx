/* تكييش — سياسة الخصوصية (الثقة المصرفية الفاتحة) */
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Seo from "@/components/Seo";

const SECTIONS = [
  {
    title: "البيانات التي نجمعها",
    body: "نجمع فقط ما نحتاجه لتنفيذ الخدمة: اسمك، رقم جوالك (واتساب)، ورقم الآيبان البنكي لتحويل المبلغ. لا نطلب منك أبداً كلمات مرور تطبيقات التقسيط أو رموز التحقق (OTP) أو بيانات بطاقاتك البنكية.",
  },
  {
    title: "كيف نستخدم بياناتك",
    body: "تُستخدم بياناتك حصراً لتنفيذ عملية التكييش والتواصل معك بخصوص طلبك، وللتواصل المستقبلي إذا وافقت على ذلك. لا نبيع بياناتك ولا نشاركها مع أي طرف ثالث لأغراض تسويقية.",
  },
  {
    title: "بيانات التصفح والتحليلات",
    body: "نستخدم أدوات تحليلات (مثل Google Analytics) لفهم كيفية استخدام الزوار للموقع وتحسين التجربة والحملات الإعلانية. هذه الأدوات تجمع بيانات مجهولة الهوية مثل الصفحات المزارة ومدة التصفح ونوع الجهاز، ولا تكشف هويتك الشخصية.",
  },
  {
    title: "حماية البيانات",
    body: "التواصل يتم عبر واتساب المشفر من طرف إلى طرف، وبيانات التحويل البنكي تُستخدم لمرة واحدة لكل عملية ولا تُخزن في أنظمة عامة. نتخذ الإجراءات التقنية والتنظيمية المناسبة لحماية بياناتك من الوصول غير المصرح به.",
  },
  {
    title: "حقوقك",
    body: "يحق لك في أي وقت طلب حذف بياناتك من سجلاتنا أو تصحيحها أو الاستفسار عن كيفية استخدامها — فقط أرسل لنا رسالة واتساب وسنستجيب خلال 48 ساعة.",
  },
  {
    title: "التواصل",
    body: "لأي استفسار حول الخصوصية، تواصل معنا عبر واتساب على الرقم +966503047304 — متاحين على مدار الساعة.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="سياسة الخصوصية | تكييش"
        description="سياسة الخصوصية لموقع تكييش: البيانات التي نجمعها، كيف نستخدمها، وكيف نحميها — بشفافية كاملة."
        path="/privacy"
        pageName="privacy"
      />
      <Header />
      <FloatingWhatsApp />
      <section className="pt-28 md:pt-36 pb-10 bg-ice">
        <div className="container max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-trust mb-3">سياسة الخصوصية</h1>
          <p className="text-foreground/60 text-sm">آخر تحديث: يوليو 2026</p>
        </div>
      </section>
      <section className="py-12 bg-white">
        <div className="container max-w-3xl space-y-8">
          <p className="text-foreground/75 leading-8">
            خصوصيتك أمانة. في تكييش نلتزم بحماية بياناتك الشخصية والتعامل معها بأعلى معايير
            الشفافية — وهذه السياسة توضح بالتفصيل ماذا نجمع ولماذا وكيف نحميه.
          </p>
          {SECTIONS.map((s, i) => (
            <div key={i}>
              <h2 className="text-xl font-bold text-trust mb-2.5">{i + 1}. {s.title}</h2>
              <p className="text-foreground/75 leading-8">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
