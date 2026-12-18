"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import HydrusScanHero from "@/components/HydrusScanHero";
import type { ContentMap } from "@/lib/content";

interface Product {
  slug: string;
  name: string;
  href: string;
  accent: string;
  heroImage: string | null;
}

interface HomeClientProps {
  products: Product[];
  content: ContentMap;
  hydrusContent: ContentMap;
}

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

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const slideRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const productTaglineKeys: Record<string, { key: string; fallback: string }> = {
  Hydrus: { key: "home.products.tagline_hydrus", fallback: "The autonomous underwater drone redefining subsea surveying." },
  Subsonus: { key: "home.products.tagline_subsonus", fallback: "Compact acoustic positioning and communication for underwater operations." },
  "Subsonus Tag": { key: "home.products.tagline_subsonus_tag", fallback: "The ultra-long-life transponder built for reliable subsea tracking." },
  "GNSS Compass": { key: "home.products.tagline_gnss_compass", fallback: "All-in-one satellite compass delivering precise heading and positioning." },
};

export default function HomeClient({ products, content, hydrusContent }: HomeClientProps) {
  const c = (key: string, fallback = "") => content[key] || fallback;
  const h = (key: string, fallback = "") => hydrusContent[key] || fallback;


  return (
    <>
      <HydrusScanHero c={c} h={h} />

      {/* Products */}
      <section id="products" className="py-24 bg-[#F8FAFC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-[#00B89F] text-xs font-semibold tracking-[0.2em] uppercase">
              {c("home.products.eyebrow", "Advanced Navigation Portfolio")}
            </span>
            <h2 className="mt-3 text-4xl font-bold text-[#1C2033]">{c("home.products.heading", "Our Products")}</h2>
            <p className="mt-3 text-[#64748B] text-sm max-w-xl mx-auto">
              {c("home.products.subtext", "RKC Technology supplies and supports the full Advanced Navigation product range across Central Europe.")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((product, i) => {
              const taglineInfo = productTaglineKeys[product.name];
              return (
                <motion.div
                  key={product.href}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={i % 2 === 0 ? slideLeft : slideRight}
                  whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(28,32,51,0.10)" }}
                  className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden transition-shadow"
                >
                  {/* Card image area */}
                  <div className="h-40 relative overflow-hidden">
                    {product.heroImage ? (
                      <>
                        <Image
                          src={product.heroImage}
                          alt={product.name}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 640px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-[#163F7A]/40" />
                      </>
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center relative"
                        style={{
                          background: `linear-gradient(135deg, #163F7A 0%, ${product.accent === "#00B89F" ? "#0D2E5A" : "#163F7A"} 100%)`,
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage: `radial-gradient(circle at 60% 40%, ${product.accent} 0%, transparent 60%)`,
                          }}
                        />
                        <span className="text-white/10 text-7xl font-bold tracking-wider uppercase select-none">
                          {product.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#1C2033] mb-2">{product.name}</h3>
                    <p className="text-[#64748B] text-sm leading-relaxed mb-5">
                      {taglineInfo ? c(taglineInfo.key, taglineInfo.fallback) : ""}
                    </p>
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-1.5 text-[#1E5FBF] text-sm font-semibold hover:gap-3 transition-all duration-200"
                    >
                      {c("home.products.card_cta", "Learn More")}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7H12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why RKC Technology */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-[#00B89F] text-xs font-semibold tracking-[0.2em] uppercase">{c("home.why.eyebrow", "Our Advantage")}</span>
            <h2 className="mt-3 text-4xl font-bold text-[#1C2033]">{c("home.why.heading", "Why RKC Technology?")}</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillarFallback.map((pillar, i) => (
              <motion.div
                key={pillar.titleKey}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={i === 0 ? slideLeft : i === 2 ? slideRight : fadeUp}
                whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(28,32,51,0.08)" }}
                className="p-8 rounded-2xl border border-[#E2E8F0] transition-shadow"
              >
                <div className="w-10 h-1 bg-[#00B89F] rounded mb-5" />
                <h3 className="text-lg font-bold text-[#1C2033] mb-3">{c(pillar.titleKey, pillar.title)}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{c(pillar.bodyKey, pillar.body)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-[#F8FAFC] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-10"
            >
              <span className="text-[#00B89F] text-xs font-semibold tracking-[0.2em] uppercase">{c("home.contact.eyebrow", "Reach Out")}</span>
              <h2 className="mt-3 text-4xl font-bold text-[#1C2033]">{c("home.contact.heading", "Get In Touch")}</h2>
              <p className="mt-4 text-[#64748B] leading-relaxed">
                {c("home.contact.subtext", "Have a question about a product or want to discuss your project? Our team will get back to you shortly.")}
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={slideLeft}
            >
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8">
                <ContactForm />
                <WhatsAppButton
                  message={c("home.contact.whatsapp_prefill", "Hi, I'm interested in Advanced Navigation products. Could you tell me more?")}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
