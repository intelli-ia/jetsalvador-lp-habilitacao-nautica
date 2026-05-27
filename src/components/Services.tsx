"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";

const steps = [
  {
    number: "01",
    title: "Entre em contato pelo nosso WhatsApp",
    body: "Atendemos 24h por dia para te guiar sobre todas as etapas iniciais e darmos entrada na sua habilitação.",
  },
  {
    number: "02",
    title: "Acesse as aulas teóricas sem sair de casa",
    body: "Assista as aulas na modalidade online com professores oficiais da Marinha do Brasil do conforto da sua casa.",
  },
  {
    number: "03",
    title: "Chegue na prova preparado e confiante",
    body: "Com nosso método de alta aprovação, você faz a sua prova com a tranquilidade que um navegador deve ter.",
  },
  {
    number: "04",
    title: "Faça suas aulas práticas com Barretão",
    body: "Aprenda a navegar com quem entende e carrega o título de um dos melhores do Brasil.",
  },
  {
    number: "05",
    title: "Documento emitido, você agora é um navegador moralizado!",
    body: "Com sua habilitação em mãos, coloque a sua embarcação na água e desfrute das maravilhas do mundo náutico.",
  },
];

// ─── Desktop: scroll-jacked sticky section ───────────────────────────────────

function DesktopProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // H1: entra, segura, some — steps só aparecem DEPOIS que o H1 acabou (0.20)
  const headerOpacity = useTransform(scrollYProgress, [0, 0.05, 0.13, 0.20], [0, 1, 1, 0]);
  const headerY      = useTransform(scrollYProgress, [0, 0.05, 0.13, 0.20], [30, 0, 0, -14]);

  // Steps: cada um ocupa a mesma posição do H1, aparecendo sequencialmente
  // [entrar-início, entrar-fim, sair-início, sair-fim]
  // Cada crossfade tem ~4% de overlap. Bloco 05 fica totalmente visível em 0.95,
  // deixando os últimos 5% (≈32vh) como "pausa" antes de sair da seção.
  const s0Opacity = useTransform(scrollYProgress, [0.20, 0.28, 0.35, 0.43], [0, 1, 1, 0]);
  const s0Y       = useTransform(scrollYProgress, [0.20, 0.28, 0.35, 0.43], [22, 0, 0, -14]);

  const s1Opacity = useTransform(scrollYProgress, [0.39, 0.47, 0.54, 0.62], [0, 1, 1, 0]);
  const s1Y       = useTransform(scrollYProgress, [0.39, 0.47, 0.54, 0.62], [22, 0, 0, -14]);

  const s2Opacity = useTransform(scrollYProgress, [0.58, 0.66, 0.73, 0.81], [0, 1, 1, 0]);
  const s2Y       = useTransform(scrollYProgress, [0.58, 0.66, 0.73, 0.81], [22, 0, 0, -14]);

  const s3Opacity = useTransform(scrollYProgress, [0.77, 0.85, 0.89, 0.95], [0, 1, 1, 0]);
  const s3Y       = useTransform(scrollYProgress, [0.77, 0.85, 0.89, 0.95], [22, 0, 0, -14]);

  // Step 05 + CTA: totalmente visível em 0.95 → trava até 1.0 antes de sair da seção
  const s4Opacity = useTransform(scrollYProgress, [0.89, 0.95], [0, 1]);
  const s4Y       = useTransform(scrollYProgress, [0.89, 0.95], [22, 0]);

  const stepAnims = [
    { opacity: s0Opacity, y: s0Y },
    { opacity: s1Opacity, y: s1Y },
    { opacity: s2Opacity, y: s2Y },
    { opacity: s3Opacity, y: s3Y },
  ];

  return (
    <section
      ref={sectionRef}
      id="processo"
      className="relative hidden md:block"
      style={{ height: "650vh" }}
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">

        {/* Background image — locked in place */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/222222222222222222.webp"
            alt="Casal se divertindo no jet ski"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Content panel — right-aligned */}
        <div className="container mx-auto px-16 flex justify-end">
          <div className="w-full max-w-[560px] -mt-40">

            {/* Container compartilhado: H1 define a altura, steps ficam absolute em cima */}
            <div className="relative mb-6 overflow-hidden">

              {/* H1 — no fluxo normal, estabelece a altura do container */}
              <motion.div style={{ opacity: headerOpacity, y: headerY }}>
                <span className="inline-block text-white/60 font-semibold text-sm uppercase tracking-widest mb-2">
                  Passo a passo
                </span>
                <h2 className="font-title text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Veja como é simples conquistar o seu passaporte para o mar
                </h2>
              </motion.div>

              {/* Steps 01–04 na mesma posição do H1 */}
              {steps.slice(0, 4).map((step, i) => (
                <motion.div
                  key={step.number}
                  style={{ opacity: stepAnims[i].opacity, y: stepAnims[i].y }}
                  className="absolute inset-0 flex items-start"
                >
                  <span
                    aria-hidden
                    className="absolute top-0 -left-2 font-title font-bold leading-none text-white/[0.08] text-[170px] select-none pointer-events-none"
                  >
                    {step.number}
                  </span>
                  <div className="relative z-10">
                    <h3 className="font-title font-bold text-white text-[24px] leading-snug mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/60 text-[17px] leading-relaxed max-w-xs">
                      {step.body}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Step 05 na mesma posição */}
              <motion.div
                style={{ opacity: s4Opacity, y: s4Y }}
                className="absolute inset-0 flex items-start"
              >
                <span
                  aria-hidden
                  className="absolute top-0 -left-2 font-title font-bold leading-none text-white/[0.08] text-[170px] select-none pointer-events-none"
                >
                  {steps[4].number}
                </span>
                <div className="relative z-10">
                  <h3 className="font-title font-bold text-white text-[24px] leading-snug mb-2">
                    {steps[4].title}
                  </h3>
                  <p className="text-white/60 text-[17px] leading-relaxed max-w-xs">
                    {steps[4].body}
                  </p>
                </div>
              </motion.div>

            </div>

            {/* CTA — mesmo efeito do bloco 05 */}
            <motion.div style={{ opacity: s4Opacity, y: s4Y }}>
              <CTAButton
                href="https://wa.me/5571991011008"
                target="_blank"
                rel="noopener noreferrer"
                label="Quero Tirar Minha Habilitação"
              />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Mobile: layout original ─────────────────────────────────────────────────

function MobileProcess() {
  return (
    <section
      id="processo-mobile"
      className="relative w-full min-h-screen flex items-start overflow-hidden md:hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/222222222222222222.webp"
          alt="Casal se divertindo no jet ski"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container mx-auto px-6 pt-24 pb-16 flex justify-center">
        <div className="w-full">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-4"
          >
            <span className="inline-block text-white/60 font-semibold text-sm uppercase tracking-widest mb-2">
              Passo a passo
            </span>
            <h2 className="font-title text-3xl font-bold text-white leading-tight">
              Veja como é simples conquistar{" "}
              o seu passaporte para o mar
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 mb-3">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="flex gap-3 items-start"
              >
                <span className="font-title text-white/50 font-bold text-base leading-none pt-0.5 flex-shrink-0 w-7">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-title font-bold text-white text-[16px] leading-snug mb-0.5">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-[14px] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <CTAButton
              href="https://wa.me/5571991011008"
              target="_blank"
              rel="noopener noreferrer"
              label="Quero Tirar Minha Habilitação"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────

export default function ProcessSection() {
  return (
    <>
      <MobileProcess />
      <DesktopProcess />
    </>
  );
}
