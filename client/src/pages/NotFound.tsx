/* تكييش — صفحة 404 (الثقة المصرفية الفاتحة) */
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Home as HomeIcon } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center pt-24 pb-16 bg-ice">
        <div className="container max-w-lg text-center">
          <p className="text-7xl font-bold text-trust/20 tabular-nums mb-4">404</p>
          <h1 className="text-2xl md:text-3xl font-bold text-trust mb-3">الصفحة غير موجودة</h1>
          <p className="text-foreground/70 leading-7 mb-8">
            يبدو أن الرابط تغيّر أو الصفحة انتقلت — لكن الحاسبة والخدمة شغّالين تمام.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-trust text-white font-semibold hover:opacity-90 transition-opacity"
            >
              <HomeIcon className="w-4.5 h-4.5" />
              العودة للرئيسية
            </Link>
            <WhatsAppButton
              message="السلام عليكم، أبي أكيّش"
              tracking={{ location: "404", page: "404" }}
            >
              تواصل واتساب
            </WhatsAppButton>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
