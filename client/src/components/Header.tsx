/* تكييش — هيدر فاتح ثابت مع شعار العلامة وCTA واتساب واحد بارز */
import WhatsAppButton from "@/components/WhatsAppButton";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/calculator", label: "الحاسبة" },
  { href: "/takyeesh-tabby", label: "تكييش تابي" },
  { href: "/cash-tamara", label: "كاش تمارا" },
  { href: "/takyeesh-madfu", label: "كاش مدفوع" },
  { href: "/faq", label: "الأسئلة الشائعة" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/92 backdrop-blur-xl shadow-[0_2px_16px_oklch(0.42_0.13_255/0.08)]" : "bg-white/70 backdrop-blur-md"
      )}
    >
      <div className="container flex items-center justify-between h-16 md:h-18">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img src="/manus-storage/tkeesh-logo-cloud_7c78ea33.png" alt="شعار تكييش" className="w-11 h-11 md:w-12 md:h-12 object-contain" />
          <div className="flex flex-col leading-none gap-1">
            <span className="text-2xl md:text-[1.7rem] font-bold text-trust tracking-tight">
              تكييش<span className="text-cta">.</span>
            </span>
            <span className="text-[11px] text-trust/60 font-semibold">نكيّشها لك — كاش خلال ساعة</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="التنقل الرئيسي">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors",
                location === item.href
                  ? "bg-trust-light text-trust"
                  : "text-foreground/75 hover:text-trust hover:bg-trust-light/60"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton
            message="السلام عليكم، أبي أكيّش"
            tracking={{ location: "navbar", page: location.replace("/", "") || "home" }}
            size="sm"
            className="hidden sm:inline-flex"
          >
            تواصل واتساب
          </WhatsAppButton>
          <button
            className="lg:hidden p-2 rounded-lg text-trust hover:bg-trust-light"
            onClick={() => setOpen(!open)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-white border-t border-border shadow-lg" aria-label="قائمة الجوال">
          <div className="container py-3 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-3 rounded-xl text-base font-medium",
                  location === item.href ? "bg-trust-light text-trust" : "text-foreground/80"
                )}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton
              message="السلام عليكم، أبي أكيّش"
              tracking={{ location: "mobile_menu", page: location.replace("/", "") || "home" }}
              size="md"
              className="mt-2"
            >
              تواصل واتساب — نرد خلال دقائق
            </WhatsAppButton>
          </div>
        </nav>
      )}
    </header>
  );
}
