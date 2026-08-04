/**
 * نظام تتبع تحويلات الواتساب — جاهز لـ Google Tag Manager / GA4 / Google Ads
 *
 * كيف يعمل:
 * 1. كل زر واتساب في الموقع يمرّ عبر trackWhatsAppClick قبل فتح الرابط
 * 2. الحدث يُدفع إلى window.dataLayer باسم "whatsapp_click" مع تفاصيل كاملة
 * 3. في GTM: أنشئ Trigger من نوع Custom Event باسم whatsapp_click
 *    ثم Tag من نوع GA4 Event + Tag من نوع Google Ads Conversion Tracking
 * 4. في Google Ads: أنشئ إجراء تحويل (Conversion Action) واربطه بالوسم
 *    → بهذا تحاسَب على "التحويل للواتساب" وليس مجرد النقر على رابط الموقع
 *
 * الدليل الكامل خطوة بخطوة في ملف tracking_setup_guide.md المسلّم مع المشروع
 */

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const WHATSAPP_NUMBER = "966557002147";

export interface WhatsAppClickParams {
  /** موقع الزر في الصفحة: hero, calculator, navbar, footer, floating, service_cta, faq ... */
  location: string;
  /** اسم الصفحة: home, calculator, tabby, tamara, madfu, landing ... */
  page: string;
  /** التطبيق المختار إن وجد */
  app?: string;
  /** مبلغ الحاسبة إن وجد */
  amount?: number;
  /** عدد الدفعات إن وجد */
  installments?: number;
}

/**
 * يدفع حدث whatsapp_click إلى dataLayer — حدث التحويل الأساسي للحملات
 */
export function trackWhatsAppClick(params: WhatsAppClickParams): void {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "whatsapp_click",
      click_location: params.location,
      page_name: params.page,
      selected_app: params.app ?? "غير محدد",
      calc_amount: params.amount ?? 0,
      calc_installments: params.installments ?? 0,
      conversion_value: params.amount ? Math.round(params.amount * 0.01) : 1,
      currency: "SAR",
      timestamp: new Date().toISOString(),
    });
  } catch {
    /* لا نكسر تجربة المستخدم إذا فشل التتبع */
  }
}

/**
 * يبني رابط واتساب مع رسالة مسبقة
 */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * تتبع مشاهدة الصفحة (يكمل تتبع GA4 التلقائي في SPA)
 */
export function trackPageView(pageName: string, path: string): void {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "virtual_page_view",
      page_name: pageName,
      page_path: path,
    });
  } catch {
    /* noop */
  }
}

/**
 * تتبع استخدام الحاسبة (حدث اهتمام — micro-conversion)
 */
export function trackCalculatorUse(app: string, amount: number, installments: number): void {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "calculator_use",
      selected_app: app,
      calc_amount: amount,
      calc_installments: installments,
    });
  } catch {
    /* noop */
  }
}
