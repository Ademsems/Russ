"use client";

import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import HydrusScanHero from "@/components/HydrusScanHero";
import KineticHeading from "@/components/KineticHeading";
import StickyCardStack from "@/components/StickyCardStack";
import type { ContentMap } from "@/lib/content";
import type { CardImage } from "@/lib/getCardImage";

interface Product {
  slug: string;
  name: string;
  href: string;
  image: CardImage | null;
  stats: { value: string; label: string }[];
}

interface HomeClientProps {
  products: Product[];
  content: ContentMap;
  hydrusContent: ContentMap;
}

const EASE = [0.19, 1, 0.22, 1] as const;
const ACCENT = "#5B8CFF";

const pillarFallback = [
  {
    titleKey: "home.why.pillar1_title",
    title: "Authorised Dealer",
    bodyKey: "home.why.pillar1_body",
    body: "We are the official authorised dealer for Advanced Navigation in Slovakia, the Czech Republic, Austria, and Hungary — giving you direct access to their full product range with genuine manufacturer support.",
  },
  {
    titleKey: "home.why.pillar2_title",
    title: "Local Support",
    bodyKey: "home.why.pillar2_body",
    body: "Based in Bratislava, we provide on-the-ground technical support, consultation, and after-sales service across the region — in your timezone and language.",
  },
  {
    titleKey: "home.why.pillar3_title",
    title: "Proven Technology",
    bodyKey: "home.why.pillar3_body",
    body: "Every product we supply is engineered by Advanced Navigation, an Australian manufacturer trusted by defence, marine, and subsea operators worldwide.",
  },
];

const productTaglineKeys: Record<string, { key: string; fallback: string }> = {
  Hydrus: { key: "home.products.tagline_hydrus", fallback: "The autonomous underwater drone redefining subsea surveying." },
  Subsonus: { key: "home.products.tagline_subsonus", fallback: "Compact acoustic positioning and communication for underwater operations." },
  "Subsonus Tag": { key: "home.products.tagline_subsonus_tag", fallback: "The ultra-long-life transponder built for reliable subsea tracking." },
  "GNSS Compass": { key: "home.products.tagline_gnss_compass", fallback: "All-in-one satellite compass delivering precise heading and positioning." },
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Fade + 12px rise, once, when it enters the viewport. */
function Reveal({
  children,
  delay = 0,
  y = 12,
  duration = 0.6,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const monoLabel = "mono text-[11px] tracking-[0.2em] uppercase";
const sectionHeading = "mt-4 font-semibold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,4.2vw,3.25rem)]";

export default function HomeClient({ products, content, hydrusContent }: HomeClientProps) {
  const c = (key: string, fallback = "") => content[key] || fallback;
  const h = (key: string, fallback = "") => hydrusContent[key] || fallback;
  const reduce = useReducedMotion();

  const pillarsContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const pillarItem = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };
  const pillarLine = {
    hidden: { width: 0 },
    visible: { width: 40, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <>
      <HydrusScanHero c={c} h={h} />

      {/* Products: no overflow-hidden here, it would break the sticky deck */}
      <section id="products" className="bg-[#05080D] py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14 sm:mb-20">
            <Reveal>
              <span className={`${monoLabel}`} style={{ color: ACCENT }}>
                {c("home.products.eyebrow", "Advanced Navigation Portfolio")}
              </span>
            </Reveal>
            <KineticHeading as="h2" delay={0.1} className={`${sectionHeading} text-white`}>
              {c("home.products.heading", "Our Products")}
            </KineticHeading>
            <Reveal delay={0.25} className="mt-5">
              <p className="text-[15.5px] leading-[1.7] text-white/60 max-w-[56ch]">
                {c(
                  "home.products.subtext",
                  "RKC Technology supplies and supports the full Advanced Navigation product range across Central Europe."
                )}
              </p>
            </Reveal>
          </div>

          <StickyCardStack
            items={products}
            getKey={(p) => p.slug}
            cardClassName="rounded-[24px] border border-white/10 bg-[#0A0F18] shadow-[0_-18px_50px_rgba(2,8,20,0.5)]"
            renderCard={(product, i) => {
              const alt = i % 2 === 1;
              const tagline = productTaglineKeys[product.name];
              const contain = product.image?.fit === "contain";
              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[460px]">
                  {/* Image */}
                  <div
                    className={`relative aspect-[16/10] lg:aspect-auto lg:col-span-7 ${alt ? "lg:order-1" : "lg:order-2"} ${
                      contain ? "bg-[#0F1522]" : "bg-[#0A0F18]"
                    }`}
                  >
                    {product.image && contain && (
                      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
                        {/* Square wrapper = the photo's own bounds, so the mask feathers its white edges into the panel */}
                        <div
                          className="relative h-full aspect-square"
                          style={{
                            WebkitMaskImage: "radial-gradient(closest-side, #000 72%, transparent 100%)",
                            maskImage: "radial-gradient(closest-side, #000 72%, transparent 100%)",
                          }}
                        >
                          <Image
                            src={product.image.src}
                            alt={product.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}
                    {product.image && !contain && (
                      <Image
                        src={product.image.src}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center"
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div
                    className={`lg:col-span-5 ${alt ? "lg:order-2" : "lg:order-1"} p-6 sm:p-10 lg:p-12 flex flex-col justify-center`}
                  >
                    <span className={`${monoLabel} text-white/50`}>
                      {pad(i + 1)} / {pad(products.length)}
                    </span>
                    <h3 className="mt-5 text-white font-semibold tracking-[-0.03em] leading-[1.02] text-[clamp(2rem,4vw,3.5rem)]">
                      {product.name}
                    </h3>
                    <p className="mt-4 text-[15.5px] leading-[1.7] text-white/60 max-w-[44ch]">
                      {tagline ? c(tagline.key, tagline.fallback) : ""}
                    </p>

                    {product.stats.length > 0 && (
                      <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                        {product.stats.map((s) => (
                          <div key={s.label} className="flex flex-col">
                            <dt className="mono order-2 mt-1 text-[11px] tracking-[0.2em] uppercase text-white/55">{s.label}</dt>
                            <dd className="mono order-1 text-white text-[clamp(1.25rem,2vw,1.75rem)] tracking-[-0.02em]">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <Link
                      href={product.href}
                      className="mt-8 self-start inline-flex items-center gap-2 text-white text-sm font-semibold pb-1 border-b border-white/25 hover:border-[#5B8CFF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {c("home.products.card_cta", "Learn More")}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path d="M2 7H12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </section>

      {/* Why RKC Technology */}
      <section className="bg-[#05080D] py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-14 sm:mb-20 max-w-3xl">
            <Reveal>
              <span className={monoLabel} style={{ color: ACCENT }}>
                {c("home.why.eyebrow", "Our Advantage")}
              </span>
            </Reveal>
            <KineticHeading as="h2" delay={0.1} className={`${sectionHeading} text-white`}>
              {c("home.why.heading", "Why RKC Technology?")}
            </KineticHeading>
          </div>

          <motion.div
            variants={pillarsContainer}
            initial={reduce ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10"
          >
            {pillarFallback.map((pillar, i) => (
              <motion.div
                key={pillar.titleKey}
                variants={pillarItem}
                className="py-10 md:py-12 md:px-10 first:md:pl-0 last:md:pr-0"
              >
                <motion.div variants={pillarLine} className="h-px mb-8" style={{ background: ACCENT }} />
                <span className={`${monoLabel} text-white/50`}>{pad(i + 1)}</span>
                <KineticHeading as="h3" className="mt-4 text-white font-semibold tracking-[-0.03em] leading-[1.1] text-[clamp(1.4rem,2.2vw,1.9rem)]">
                  {c(pillar.titleKey, pillar.title)}
                </KineticHeading>
                <p className="mt-4 text-[15px] leading-[1.7] text-white/60">{c(pillar.bodyKey, pillar.body)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact: stays light so the form is readable; clean edge from the dark section above */}
      <section id="contact" className="bg-[#F8FAFC] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <Reveal>
                <span className={monoLabel} style={{ color: "#1E5FBF" }}>
                  {c("home.contact.eyebrow", "Reach Out")}
                </span>
              </Reveal>
              <KineticHeading as="h2" delay={0.1} className={`${sectionHeading} text-[#1C2033]`}>
                {c("home.contact.heading", "Get In Touch")}
              </KineticHeading>
              <Reveal delay={0.25} className="mt-4">
                <p className="text-[#64748B] leading-relaxed">
                  {c("home.contact.subtext", "Have a question about a product or want to discuss your project? Our team will get back to you shortly.")}
                </p>
              </Reveal>
            </div>
            <Reveal y={24} duration={0.8}>
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8">
                <ContactForm />
                <WhatsAppButton
                  message={c("home.contact.whatsapp_prefill", "Hi, I'm interested in Advanced Navigation products. Could you tell me more?")}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
