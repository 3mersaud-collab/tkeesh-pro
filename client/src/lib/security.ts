/**
 * تكييش — حماية خفيفة ضد النسخ (deterrence, not prevention)
 * لا تعطل: لوحة المفاتيح، قارئات الشاشة، التحديد العادي، DevTools
 * فقط تمنع: السحب للصور، القائمة المختصرة على الصور
 */

export function initContentProtection() {
  // Prevent image drag (does not affect text selection or accessibility)
  document.addEventListener('dragstart', (e) => {
    if (e.target instanceof HTMLImageElement) {
      e.preventDefault();
    }
  });

  // Prevent right-click on images only (not on text or other elements)
  document.addEventListener('contextmenu', (e) => {
    if (e.target instanceof HTMLImageElement) {
      e.preventDefault();
    }
  });
}

/**
 * Copyright comment injected into page source
 */
export const COPYRIGHT_NOTICE = `
<!--
  © 2024-2026 تكييش (tkeesh.co). جميع الحقوق محفوظة.
  هذا الموقع ومحتوياته محمية بموجب حقوق الملكية الفكرية.
  يُمنع نسخ أو إعادة إنتاج أي جزء من هذا الموقع بدون إذن كتابي مسبق.
-->`;
