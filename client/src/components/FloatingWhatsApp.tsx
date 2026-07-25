/* تكييش — زر واتساب عائم دائم الحضور مع نبضة الاتصال */
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { trackWhatsAppClick, waLink } from "@/lib/tracking";
import { useLocation } from "wouter";

export default function FloatingWhatsApp() {
  const [location] = useLocation();
  return (
    <a
      href={waLink("السلام عليكم، أبي أكيّش")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ location: "floating", page: location.replace("/", "") || "home" })}
      className="fixed bottom-5 left-5 z-50 w-14 h-14 rounded-full btn-whatsapp flex items-center justify-center shadow-xl"
      aria-label="تواصل معنا عبر واتساب"
      data-conversion="whatsapp_click"
      data-location="floating"
    >
      <WhatsAppIcon className="w-7 h-7" />
      <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-white pulse-dot" aria-hidden="true" />
    </a>
  );
}
