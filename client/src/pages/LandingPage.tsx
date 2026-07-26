/*
 * تكييش — صفحة هبوط إعلانية /landing (للحملات المدفوعة)
 * الأساس العلمي: صفحة بدون تشتيت (attention ratio 1:1)، حاسبة مركزية فورية،
 * CTA واتساب واحد مكرر، عناصر ثقة مكثفة — كل نقرة تتجه للتحويل فقط
 */
import Calculator from "@/components/Calculator";
import Seo from "@/components/Seo";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Eye, ShieldCheck, Timer } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ice">
      <Seo
        title="كيّش رصيدك الآن — كاش خلال ساعة من تابي وتمارا ومدفوع | تكييش"
        description="حوّل رصيد تابي وتمارا ومدفوع إلى كاش في حسابك خلال ساعة. احسب الصافي فوراً وأرسل النتيجة واتساب — نرد خلال دقائق، متاحين 24/7."
        path="/landing"
        pageName="landing"
      />

      {/* هيدر مبسط بدون تنقل — نسبة انتباه 1:1 */}
      <header className="py-4 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-center gap-2.5">
          <img src="/manus-storage/tkeesh-logo-cloud_7c78ea33.png" alt="شعار تكييش" className="w-10 h-10 object-contain" />
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold text-trust">تكييش</span>
            <span className="text-[11px] text-muted-foreground font-medium">نكيّشها لك</span>
          </div>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <img
          src="/manus-storage/tkeesh-pattern_cc634029.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />
        <div className="container relative py-10 md:py-16 max-w-xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-1.5 text-sm font-semibold text-trust shadow-sm mb-5">
            <span className="relative w-2.5 h-2.5 rounded-full bg-cta pulse-dot" />
            متاحين الآن — نرد خلال دقائق
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-trust leading-snug mb-4">
            رصيدك في التقسيط
            <br />
            <span className="text-cta">يتحوّل كاش خلال ساعة</span>
          </h1>
          <p className="text-foreground/70 leading-7 mb-7">
            احسب المبلغ اللي بيوصل حسابك — بشفافية كاملة قبل ما ترسل أي رسالة.
          </p>

          <div className="text-right">
            <Calculator page="landing" compact />
          </div>

          {/* عناصر الثقة */}
          <div className="grid grid-cols-3 gap-3 mt-7">
            {[
              { icon: Timer, text: "التحويل خلال ساعة" },
              { icon: ShieldCheck, text: "شراء حقيقي وآمن" },
              { icon: Eye, text: "بدون رسوم مخفية" },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl border border-border p-3 flex flex-col items-center gap-1.5">
                <t.icon className="w-5 h-5 text-cta" />
                <span className="text-xs font-semibold text-foreground/75">{t.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <WhatsAppButton
              message="السلام عليكم، أبي أكيّش"
              tracking={{ location: "landing_bottom", page: "landing" }}
              size="lg"
              className="w-full"
            >
              أو تواصل مباشرة — واتساب
            </WhatsAppButton>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-muted-foreground bg-white border-t border-border">
        <p>تكييش — نكيّشها لك • خدمة موثوقة في جميع مناطق السعودية • متاحين 24/7</p>
      </footer>
    </div>
  );
}
