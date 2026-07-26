/*
 * تكييش — قالب صفحة خدمة موحد (تابي/تمارا/مدفوع)
 * الأساس العلمي: هيكل ثابت يخفض الحمل المعرفي، FAQ يعالج الاعتراضات،
 * حاسبة مدمجة (سياق الفعل = تحويل أعلى)، عناصر ثقة قرب كل CTA
 */
import Calculator from "@/components/Calculator";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Seo from "@/components/Seo";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LucideIcon, MessageCircle, ShoppingBag, Wallet } from "lucide-react";
import { ReactNode } from "react";
import { Link } from "wouter";

export interface ServiceFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServicePageProps {
  slug: string;
  pageName: string;
  appName: string;
  seoTitle: string;
  seoDescription: string;
  badge: string;
  heroTitle: ReactNode;
  heroDesc: string;
  heroCta: string;
  waMessage: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  steps: { title: string; desc: string }[];
  features: ServiceFeature[];
  featuresTitle: string;
  faqs: ServiceFaq[];
  stats: { num: string; label: string }[];
}

const STEP_ICONS = [MessageCircle, ShoppingBag, Wallet];

export default function ServicePage(p: ServicePageProps) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: p.seoTitle,
      provider: { "@id": "https://www.tkeesh.me/#org" },
      areaServed: "SA",
      description: p.seoDescription,
      url: `https://www.tkeesh.me/${p.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://www.tkeesh.me/" },
        { "@type": "ListItem", position: 2, name: p.appName, item: `https://www.tkeesh.me/${p.slug}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={p.seoTitle}
        description={p.seoDescription}
        path={`/${p.slug}`}
        pageName={p.pageName}
        jsonLd={jsonLd}
      />
      <Header />
      <FloatingWhatsApp />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-14 bg-ice relative overflow-hidden">
        <img
          src="/manus-storage/tkeesh-pattern_cc634029.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />
        <div className="container relative">
          <nav className="text-sm text-muted-foreground mb-6" aria-label="مسار التنقل">
            <Link href="/" className="hover:text-trust">الرئيسية</Link>
            <span className="mx-2">←</span>
            <span className="text-trust font-medium">{p.appName}</span>
          </nav>
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 items-start">
            <div>
              <span className="inline-block bg-white border border-border rounded-full px-4 py-1.5 text-sm font-semibold text-trust shadow-sm mb-5">
                {p.badge}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-trust leading-snug mb-5">{p.heroTitle}</h1>
              <p className="text-lg text-foreground/70 leading-8 mb-7 max-w-xl">{p.heroDesc}</p>
              <WhatsAppButton
                message={p.waMessage}
                tracking={{ location: "hero", page: p.pageName, app: p.appName }}
                size="lg"
              >
                {p.heroCta}
              </WhatsAppButton>
              <div className="grid grid-cols-3 gap-4 mt-10 max-w-md">
                {p.stats.map((s, i) => (
                  <div key={i} className="bg-white/80 rounded-2xl border border-border p-3.5 text-center">
                    <p className="font-bold text-trust text-sm md:text-base">{s.num}</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:max-w-[500px] w-full mx-auto">
              <Calculator page={p.pageName} compact defaultApp={p.appName === "كوبونات" ? "أخرى" : p.appName.replace("كاش ", "").replace("تكييش ", "")} />
            </div>
          </div>
        </div>
      </section>

      {/* ما هو */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-trust mb-5">{p.aboutTitle}</h2>
          {p.aboutParagraphs.map((para, i) => (
            <p key={i} className="text-foreground/75 leading-8 mb-4">{para}</p>
          ))}
        </div>
      </section>

      {/* الخطوات */}
      <section className="py-16 md:py-20 bg-ice">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-trust mb-10 text-center">كيف تتم العملية؟</h2>
          <div className="space-y-0">
            {p.steps.map((step, i) => {
              const Icon = STEP_ICONS[i % STEP_ICONS.length];
              return (
                <div key={i} className="relative flex gap-5 pb-9 last:pb-0">
                  {i < p.steps.length - 1 && (
                    <span className="absolute right-[23px] top-14 bottom-0 w-px bg-trust/20" aria-hidden="true" />
                  )}
                  <span className="w-12 h-12 rounded-full bg-white border-2 border-cta/50 flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-5.5 h-5.5 text-cta" />
                  </span>
                  <div className="pt-1">
                    <p className="flex items-center gap-2 text-lg font-bold text-trust mb-1.5">
                      <span className="text-xs font-bold text-white bg-trust rounded-full w-5.5 h-5.5 flex items-center justify-center tabular-nums">
                        {i + 1}
                      </span>
                      {step.title}
                    </p>
                    <p className="text-sm text-foreground/70 leading-7 max-w-lg">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* المزايا */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-trust mb-10 text-center">{p.featuresTitle}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {p.features.map((f, i) => (
              <div key={i} className="bg-ice rounded-2xl border border-border p-5">
                <span className="w-11 h-11 rounded-xl bg-cta/10 flex items-center justify-center mb-3.5">
                  <f.icon className="w-5.5 h-5.5 text-cta" />
                </span>
                <h3 className="font-bold text-trust mb-1.5">{f.title}</h3>
                <p className="text-sm text-foreground/70 leading-6">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-ice">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-trust mb-8 text-center">أسئلة شائعة عن {p.appName}</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {p.faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`sfaq-${i}`}
                className="bg-white rounded-2xl border border-border px-5 data-[state=open]:border-cta/40"
              >
                <AccordionTrigger className="text-right font-bold text-trust hover:no-underline py-4">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/75 leading-7 pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA أخير */}
      <section className="py-16 bg-white text-center">
        <div className="container max-w-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-trust mb-4">جاهز تبدأ؟</h2>
          <p className="text-foreground/70 leading-7 mb-7">
            أرسل لنا المبلغ عبر واتساب — نأكد لك الرقم النهائي قبل أي التزام، والكاش يوصلك خلال ساعة.
          </p>
          <WhatsAppButton
            message={p.waMessage}
            tracking={{ location: "final_cta", page: p.pageName, app: p.appName }}
            size="lg"
          >
            {p.heroCta}
          </WhatsAppButton>
        </div>
      </section>

      <Footer />
    </div>
  );
}
