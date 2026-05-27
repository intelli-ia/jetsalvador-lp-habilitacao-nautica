"use client";

import { motion } from "motion/react";
import { CTAButton } from "@/components/ui/CTAButton";

const images = [
  "/cta/gallery-01.webp", "/cta/gallery-02.webp", "/cta/gallery-03.webp",
  "/cta/gallery-04.webp", "/cta/gallery-05.webp", "/cta/gallery-06.webp",
  "/cta/gallery-07.webp", "/cta/gallery-08.webp", "/cta/gallery-09.webp",
  "/cta/gallery-10.webp", "/cta/gallery-11.webp", "/cta/gallery-12.webp",
];

function col(start: number, n = 7): string[] {
  return Array.from({ length: n }, (_, i) => images[(start + i) % images.length]);
}

function ImageColumn({ srcs, offsetY = 0 }: { srcs: string[]; offsetY?: number }) {
  return (
    <div className="flex flex-col gap-2 flex-shrink-0" style={{ paddingTop: offsetY }}>
      {srcs.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={src}
          alt=""
          className="w-[155px] h-[100px] object-cover rounded-xl flex-shrink-0"
          loading="lazy"
        />
      ))}
    </div>
  );
}

export function FinalCTASection() {
  return (
    <section className="relative w-full bg-[#0A1628] overflow-hidden">

      {/* ── Overlay escuro sobre o mosaico ── */}
      <div className="hidden xl:block absolute inset-0 bg-black/50 z-[5] pointer-events-none" />

      {/* ── Left image columns (xl+) — 3 colunas ── */}
      <div className="hidden xl:flex gap-2 p-2 absolute left-0 top-0 bottom-0">
        <ImageColumn srcs={col(0)} offsetY={0} />
        <ImageColumn srcs={col(3)} offsetY={55} />
        <ImageColumn srcs={col(6)} offsetY={25} />
      </div>

      {/* ── Right image columns (xl+) — 3 colunas ── */}
      <div className="hidden xl:flex gap-2 p-2 absolute right-0 top-0 bottom-0">
        <ImageColumn srcs={col(9)} offsetY={25} />
        <ImageColumn srcs={col(0)} offsetY={55} />
        <ImageColumn srcs={col(3)} offsetY={0} />
      </div>

      {/* ── Bottom center columns — 3 colunas, apenas abaixo do CTA ── */}
      <div className="hidden xl:flex gap-2 p-2 absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="flex flex-col gap-2 flex-shrink-0" style={{ transform: "translateY(-30px)" }}>
          {col(2, 2).map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" className="w-[155px] h-[100px] object-cover rounded-xl flex-shrink-0" loading="lazy" />
          ))}
        </div>
        <div className="flex flex-col gap-2 flex-shrink-0">
          {col(6, 2).map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" className="w-[155px] h-[100px] object-cover rounded-xl flex-shrink-0" loading="lazy" />
          ))}
        </div>
        <div className="flex flex-col gap-2 flex-shrink-0" style={{ transform: "translateY(-15px)" }}>
          {col(10, 2).map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" className="w-[155px] h-[100px] object-cover rounded-xl flex-shrink-0" loading="lazy" />
          ))}
        </div>
      </div>

      {/* ── Center copy ── */}
      <div className="relative z-10 flex items-center justify-center py-20 px-6 xl:px-[160px]" style={{ minHeight: 820 }}>
        {/* Glass rectangle — wide */}
        <div className="relative z-20 max-w-5xl w-full rounded-3xl px-12 py-8"
          style={{
            background: "rgba(255, 255, 255, 0.04)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {/* Copy — constrained width, centered inside the glass */}
          <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <span className="inline-block text-[#00B8D9] font-semibold text-sm uppercase tracking-widest mb-4">
              Sua jornada começa agora
            </span>
            <h2 className="font-title text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
              Tire sua habilitação náutica com quem mais entende{"\u00A0"}do{"\u00A0"}assunto.
            </h2>
            <p className="text-white/60 text-lg font-light leading-relaxed">
              Mais de 500 alunos formados, 95% de aprovação nos exames oficiais
              e 15 anos de experiência na Baía de Todos os Santos. Sua
              habilitação está em boas mãos.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center items-center mb-6"
          >
            <CTAButton
              href="https://wa.me/5571991011008"
              target="_blank"
              rel="noopener noreferrer"
              label="Quero Tirar Minha Habilitação"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-white/40 text-sm flex items-center justify-center gap-2"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Atendimento 24h no WhatsApp
          </motion.p>
          </div>{/* end copy */}
        </div>{/* end glass */}
      </div>
    </section>
  );
}
