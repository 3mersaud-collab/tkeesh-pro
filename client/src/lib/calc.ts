/**
 * منطق حاسبة التكييش — نفس معادلة الموقع الأصلي حرفياً
 * شراء 5,000 → بيع 86% = 4,300 → رسوم إدارية 10% من البيع = 430 → دفعة أولى 25% من البيع = 1,075
 * عليك (الدفعة الأولى على العميل): بيع - رسوم = 3,870
 * علينا (نتكفل بالدفعة الأولى):    بيع - رسوم - دفعة = 2,795
 * النطاق المتوقع: علينا ±10% → من 2,516 إلى 3,075
 */

export const SELL_RATIO = 0.86; // نسبة البيع من قيمة الشراء
export const ADMIN_FEE_RATIO = 0.1; // الرسوم الإدارية من مبلغ البيع
export const FIRST_PAYMENT_RATIO = 0.25; // الدفعة الأولى من مبلغ البيع
export const RANGE_MARGIN = 0.1; // هامش النطاق المتوقع

export const MIN_AMOUNT = 800;
export const MAX_AMOUNT = 20000;
export const DEFAULT_AMOUNT = 5000;
export const QUICK_AMOUNTS = [2000, 5000, 10000, 15000];
export const INSTALLMENT_OPTIONS = [4, 6, 9, 12, 18, 24];

export interface CalcResult {
  purchase: number; // مبلغ الشراء
  sell: number; // مبلغ البيع (86%)
  adminFee: number; // الرسوم الإدارية (10% من البيع)
  firstPayment: number; // الدفعة الأولى (25% من البيع)
  netOnYou: number; // إذا الدفعة عليك
  netOnUs: number; // إذا الدفعة علينا
  rangeMin: number; // أدنى الصافي المتوقع
  rangeMax: number; // أعلى الصافي المتوقع
}

export function calculate(purchase: number): CalcResult {
  const sell = Math.round(purchase * SELL_RATIO);
  const adminFee = Math.round(sell * ADMIN_FEE_RATIO);
  const firstPayment = Math.round(sell * FIRST_PAYMENT_RATIO);
  const netOnYou = sell - adminFee;
  const netOnUs = sell - adminFee - firstPayment;
  const rangeMin = Math.round(netOnUs * (1 - RANGE_MARGIN));
  const rangeMax = Math.round(netOnUs * (1 + RANGE_MARGIN));
  return { purchase, sell, adminFee, firstPayment, netOnYou, netOnUs, rangeMin, rangeMax };
}

export function fmt(n: number): string {
  return n.toLocaleString("ar-SA-u-nu-latn");
}

export const SHARIA_NOTE =
  "* أرقام تقريبية مقاربة للواقع حسب خبراتنا في السوق. لا يوجد ضمان أو سعر ثابت — هذا لا يجوز شرعاً حسب اجتهادنا والله أعلم.";
