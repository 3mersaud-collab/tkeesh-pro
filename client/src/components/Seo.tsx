/* تكييش — مكوّن SEO يدير العنوان والوصف وschema لكل صفحة + تتبع مشاهدة الصفحة */
import { trackPageView } from "@/lib/tracking";
import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  pageName: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export default function Seo({ title, description, path, pageName, jsonLd }: SeoProps) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", `https://www.tkeesh.me${path}`);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", `https://www.tkeesh.me${path}`);
    // صفحة الهبوط الإعلانية لا تُفهرس (تكرار محتوى + مخصصة للحملات فقط)
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute("content", path === "/landing" ? "noindex, follow" : "index, follow");

    trackPageView(pageName, path);

    // JSON-LD ديناميكي للصفحة
    const id = "page-jsonld";
    document.getElementById(id)?.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = id;
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [title, description, path, pageName, jsonLd]);

  return null;
}
