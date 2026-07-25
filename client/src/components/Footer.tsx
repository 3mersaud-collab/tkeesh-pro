/* تكييش — فوتر أزرق ثقة عميق مع روابط كاملة */
import WhatsAppButton from "@/components/WhatsAppButton";
import { Link } from "wouter";

const APPS = ["تابي (tabby)", "تمارا (tamara)", "إمكان (Emkan)", "كوارا (Quara)", "مورا (Mora)", "مدفوع (Madfu)"];

export default function Footer() {
  return (
    <footer className="bg-trust text-white/90 mt-0" role="contentinfo">
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1.5 space-y-4">
            <div className="flex items-center gap-2.5">
              <img src="/manus-storage/tkeesh-logo-cloud_7c78ea33.png" alt="شعار تكييش" className="w-11 h-11 object-contain" />
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-bold text-white">تكييش</span>
                <span className="text-xs text-white/60">نكيّشها لك</span>
              </div>
            </div>
            <p className="text-sm leading-7 text-white/70 max-w-xs">
              خدمة تكييش موثوقة وسريعة. نحوّل رصيدك في تطبيقات التقسيط إلى سيولة نقدية في حسابك البنكي خلال ساعة — بشفافية كاملة تعرفها قبل ما تبدأ.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">خدماتنا</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/takyeesh-tabby" className="hover:text-white text-white/70 transition-colors">تكييش تابي</Link></li>
              <li><Link href="/cash-tamara" className="hover:text-white text-white/70 transition-colors">كاش تمارا</Link></li>
              <li><Link href="/takyeesh-madfu" className="hover:text-white text-white/70 transition-colors">كاش مدفوع</Link></li>
              <li><Link href="/calculator" className="hover:text-white text-white/70 transition-colors">حاسبة التكييش</Link></li>
              <li><Link href="/faq" className="hover:text-white text-white/70 transition-colors">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">تطبيقات التقسيط</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {APPS.map((app) => (
                <li key={app}>{app}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold">تواصل معنا</h3>
            <p className="text-sm text-white/70">متاحين على مدار الساعة — نرد خلال دقائق</p>
            <WhatsAppButton
              message="السلام عليكم، أبي أكيّش"
              tracking={{ location: "footer", page: "all" }}
              size="md"
            >
              واتساب 24/7
            </WhatsAppButton>
            <p className="text-xs text-white/50 tabular-nums" dir="ltr">+966 55 700 2147</p>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
            <Link href="/terms" className="hover:text-white transition-colors">الشروط والأحكام</Link>
          </div>
          <p>خدمة موثوقة في الرياض وجميع مناطق السعودية</p>
        </div>
      </div>
    </footer>
  );
}
