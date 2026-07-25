/*
 * تكييش — الحاسبة المطوّرة (نفس معادلة الموقع الأصلي حرفياً)
 * الأساس العلمي: شفافية الأرقام تخفض قلق المعاملة (Baymard 19%)،
 * تحديث لحظي بدون زر "احسب" (توقّع = ثقة)، عدّادات tabular-nums،
 * شلال الأرقام يشرح للعميل كل ريال وين راح (Endowed Progress + Transparency)
 */
import WhatsAppButton from "@/components/WhatsAppButton";
import { Slider } from "@/components/ui/slider";
import {
  calculate,
  DEFAULT_AMOUNT,
  fmt,
  INSTALLMENT_OPTIONS,
  MAX_AMOUNT,
  MIN_AMOUNT,
  QUICK_AMOUNTS,
  SHARIA_NOTE,
} from "@/lib/calc";
import { trackCalculatorUse } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import { ArrowDown, ChevronDown, ChevronUp, Info, ShieldCheck, Timer, Wallet } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const APPS = [
  { id: "تابي", label: "تابي", emoji: "💳" },
  { id: "تمارا", label: "تمارا", emoji: "🛒" },
  { id: "مدفوع", label: "مدفوع", emoji: "📱" },
  { id: "أخرى", label: "تطبيق آخر", emoji: "➕" },
];

/** عدّاد رقمي متحرك سريع (<400ms) */
function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const [display, setDisplay] = useState(value);
  const raf = useRef<number>(0);
  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const t0 = performance.now();
    const dur = 350;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + diff * eased));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className={cn("tabular-nums", className)}>{fmt(display)}</span>;
}

interface CalculatorProps {
  page: string;
  compact?: boolean;
  defaultApp?: string;
}

export default function Calculator({ page, compact = false, defaultApp = "تابي" }: CalculatorProps) {
  const [app, setApp] = useState(defaultApp);
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [installments, setInstallments] = useState(4);
  const [showDetails, setShowDetails] = useState(!compact);
  const r = useMemo(() => calculate(amount), [amount]);
  const trackTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // تتبع استخدام الحاسبة (micro-conversion) مع تأخير بسيط لتجنب الإغراق
  useEffect(() => {
    clearTimeout(trackTimer.current);
    trackTimer.current = setTimeout(() => trackCalculatorUse(app, amount, installments), 900);
    return () => clearTimeout(trackTimer.current);
  }, [app, amount, installments]);

  const waMessage = [
    "السلام عليكم، أبي أكيّش من تكييش:",
    "━━━━━━━━━━━━━━━━",
    `📱 التطبيق: ${app}`,
    `💰 المبلغ: ${fmt(amount)} ريال`,
    `📅 عدد الدفعات: ${installments}`,
    `💳 الصافي المتوقع: من ${fmt(r.rangeMin)} إلى ${fmt(r.rangeMax)} ريال`,
    "━━━━━━━━━━━━━━━━",
    "أبي أبدأ العملية الآن",
  ].join("\n");

  return (
    <div className="calc-card p-5 md:p-7 w-full" role="region" aria-label="حاسبة السيولة">
      {/* رأس الحاسبة */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-trust flex items-center gap-2">
            <Wallet className="w-5 h-5 text-cta" />
            حاسبة السيولة
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">احسبها بنفسك — تحديث لحظي بدون انتظار</p>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-cta bg-cta/10 px-3 py-1.5 rounded-full">
          <span className="relative w-2 h-2 rounded-full bg-cta pulse-dot" />
          جاهز للتحويل
        </span>
      </div>

      {/* اختيار التطبيق */}
      <div className="grid grid-cols-4 gap-2 mb-5" role="radiogroup" aria-label="اختر التطبيق">
        {APPS.map((a) => (
          <button
            key={a.id}
            role="radio"
            aria-checked={app === a.id}
            onClick={() => setApp(a.id)}
            className={cn(
              "flex flex-col items-center gap-1 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150",
              app === a.id
                ? "border-cta bg-cta/8 text-trust shadow-[0_2px_8px_oklch(0.64_0.17_152/0.15)]"
                : "border-border bg-white text-foreground/70 hover:border-cta/40"
            )}
          >
            <span className="text-lg leading-none">{a.emoji}</span>
            {a.label}
          </button>
        ))}
      </div>

      {/* المبلغ */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-foreground">المبلغ المطلوب</label>
          <span className="text-lg font-bold text-trust tabular-nums">{fmt(amount)} ريال</span>
        </div>
        <div className="flex gap-2 mb-3 flex-wrap">
          {QUICK_AMOUNTS.map((q) => (
            <button
              key={q}
              onClick={() => setAmount(q)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all duration-150",
                amount === q
                  ? "bg-trust text-white border-trust"
                  : "bg-white border-border text-foreground/70 hover:border-trust/50"
              )}
            >
              {fmt(q)}
            </button>
          ))}
        </div>
        <Slider
          value={[amount]}
          min={MIN_AMOUNT}
          max={MAX_AMOUNT}
          step={100}
          onValueChange={(v) => setAmount(v[0])}
          aria-label="المبلغ المطلوب"
          className="**:data-[slot=slider-range]:bg-cta **:data-[slot=slider-thumb]:border-cta"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1.5 tabular-nums">
          <span>{fmt(MIN_AMOUNT)} ريال</span>
          <span>{fmt(MAX_AMOUNT)} ريال</span>
        </div>
      </div>

      {/* عدد الدفعات */}
      <div className="mb-5">
        <label className="text-sm font-semibold text-foreground block mb-2">عدد الدفعات</label>
        <div className="grid grid-cols-6 gap-1.5">
          {INSTALLMENT_OPTIONS.map((n) => (
            <button
              key={n}
              onClick={() => setInstallments(n)}
              className={cn(
                "py-2 rounded-xl text-sm font-semibold border transition-all duration-150 tabular-nums",
                installments === n
                  ? "bg-trust text-white border-trust"
                  : "bg-white border-border text-foreground/70 hover:border-trust/50"
              )}
            >
              {n}
            </button>
          ))}
        </div>
        {installments === 4 && (
          <p className="text-xs text-cta font-medium mt-2 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            بدون فوائد — تابي وتمارا
          </p>
        )}
      </div>

      {/* شلال الأرقام — توقيع الشفافية */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="w-full flex items-center justify-between text-sm font-semibold text-trust bg-trust-light/70 rounded-xl px-4 py-3 mb-3 transition-colors hover:bg-trust-light"
        aria-expanded={showDetails}
      >
        <span className="flex items-center gap-2">
          <Info className="w-4 h-4" />
          وين يروح كل ريال؟ (تفاصيل الحساب)
        </span>
        {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {showDetails && (
        <div className="space-y-0 mb-4">
          {[
            { label: "مبلغ الشراء من المتجر", value: r.purchase, note: "قيمة المنتج اللي تشتريه من رصيدك", type: "start" },
            { label: "مبلغ البيع (86%)", value: r.sell, note: "نبيع المنتج فوراً بسعر السوق الفعلي", type: "step" },
            { label: "الرسوم الإدارية (10%)", value: -r.adminFee, note: "رسوم الخدمة — محسوبة من مبلغ البيع", type: "minus" },
            { label: "الدفعة الأولى (25%)", value: -r.firstPayment, note: "تُخصم فقط إذا تكفلنا فيها عنك", type: "minus" },
          ].map((row, i) => (
            <div key={i} className="relative flex items-start gap-3 pb-4">
              {i < 3 && <span className="absolute right-[9px] top-6 bottom-0 w-px bg-border" aria-hidden="true" />}
              <span
                className={cn(
                  "mt-1 w-[19px] h-[19px] rounded-full flex items-center justify-center shrink-0 text-white",
                  row.type === "start" ? "bg-trust" : row.type === "minus" ? "bg-amberbadge" : "bg-cta"
                )}
              >
                <ArrowDown className="w-3 h-3" />
              </span>
              <div className="flex-1 flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-foreground leading-tight">{row.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{row.note}</p>
                </div>
                <AnimatedNumber
                  value={Math.abs(row.value)}
                  className={cn(
                    "text-sm font-bold shrink-0",
                    row.value < 0 ? "text-amberbadge" : "text-trust"
                  )}
                />
              </div>
            </div>
          ))}

          {/* الحالتان */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-border bg-white p-3.5 text-center">
              <p className="text-xs text-muted-foreground mb-1">إذا الدفعة الأولى عليك</p>
              <AnimatedNumber value={r.netOnYou} className="text-xl font-bold text-trust" />
              <p className="text-[11px] text-muted-foreground mt-0.5">ريال — تدفع الدفعة بنفسك</p>
            </div>
            <div className="rounded-xl border-2 border-cta/50 bg-cta/5 p-3.5 text-center">
              <p className="text-xs text-cta font-semibold mb-1">إذا الدفعة الأولى علينا</p>
              <AnimatedNumber value={r.netOnUs} className="text-xl font-bold text-cta" />
              <p className="text-[11px] text-muted-foreground mt-0.5">ريال — نتكفل فيها عنك</p>
            </div>
          </div>
        </div>
      )}

      {/* الصافي المتوقع */}
      <div className="rounded-2xl bg-gradient-to-l from-trust to-[oklch(0.36_0.12_260)] text-white p-5 text-center mb-3">
        <p className="text-sm text-white/80 mb-1">الصافي المتوقع يوصل حسابك</p>
        <p className="text-3xl md:text-4xl font-bold tabular-nums">
          <AnimatedNumber value={r.rangeMin} /> <span className="text-lg font-medium text-white/70">إلى</span>{" "}
          <AnimatedNumber value={r.rangeMax} />
        </p>
        <p className="text-xs text-white/70 mt-1 flex items-center justify-center gap-1.5">
          <Timer className="w-3.5 h-3.5" />
          ريال سعودي — التحويل خلال ساعة من بداية العملية
        </p>
      </div>

      <p className="text-[11px] leading-5 text-muted-foreground mb-4">{SHARIA_NOTE}</p>

      <WhatsAppButton
        message={waMessage}
        tracking={{ location: "calculator", page, app, amount, installments }}
        size="lg"
        className="w-full"
      >
        أرسل التفاصيل وابدأ الآن — واتساب
      </WhatsAppButton>
      <p className="text-center text-xs text-muted-foreground mt-2.5">نرد خلال دقائق • متاحين 24/7</p>
    </div>
  );
}
