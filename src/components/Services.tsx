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

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // H1: entra, segura, some — steps só aparecem DEPOIS que o H1 acabou (0.20)
  const headerOpacity = useTransform(scrollYProgress, [0, 0.05, 0.13, 0.20], [0, 1, 1, 0]);
  const headerY      = useTransform(scrollYProgress, [0, 0.05, 0.13, 0.20], [30, 0, 0, -14]);

  // Steps: crossfade sequencial na mesma posição do H1
  const s0Opacity = useTransform(scrollYProgress, [0.20, 0.28, 0.35, 0.43], [0, 1, 1, 0]);
  const s0Y       = useTransform(scrollYProgress, [0.20, 0.28, 0.35, 0.43], [22, 0, 0, -14]);

  const s1Opacity = useTransform(scrollYProgress, [0.39, 0.47, 0.54, 0.62], [0, 1, 1, 0]);
  const s1Y       = useTransform(scrollYProgress, [0.39, 0.47, 0.54, 0.62], [22, 0, 0, -14]);

  const s2Opacity = useTransform(scrollYProgress, [0.58, 0.66, 0.73, 0.81], [0, 1, 1, 0]);
  const s2Y       = useTransform(scrollYProgress, [0.58, 0.66, 0.73, 0.81], [22, 0, 0, -14]);

  const s3Opacity = useTransform(scrollYProgress, [0.77, 0.85, 0.89, 0.95], [0, 1, 1, 0]);
  const s3Y       = useTransform(scrollYProgress, [0.77, 0.85, 0.89, 0.95], [22, 0, 0, -14]);

  // Step 05 + CTA: totalmente visível em 0.95 → trava até 1.0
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
      className="relative"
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
          {/* Overlay mobile para legibilidade */}
          <div className="absolute inset-0 bg-black/45 md:bg-transparent" />
        </div>

        {/* Content panel */}
        <div className="container mx-auto px-6 md:px-16 flex justify-center md:justify-end">
          <div className="w-full md:max-w-[560px] md:-mt-40">

            {/* Container compartilhado: H1 define a altura, steps ficam absolute em cima */}
            <div className="relative mb-6 overflow-hidden">

              {/* H1 — no fluxo normal, estabelece a altura do container */}
              <motion.div style={{ opacity: headerOpacity, y: headerY }}>
                <span className="inline-block text-white/60 font-semibold text-sm uppercase tracking-widest mb-2">
                  Passo a passo
                </span>
                <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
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
                    className="absolute top-0 -left-2 font-title font-bold leading-none text-white/[0.08] text-[110px] md:text-[170px] select-none pointer-events-none"
                  >
                    {step.number}
                  </span>
                  <div className="relative z-10">
                    <h3 className="font-title font-bold text-white text-[19px] md:text-[24px] leading-snug mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/60 text-[15px] md:text-[17px] leading-relaxed max-w-xs">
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
                  className="absolute top-0 -left-2 font-title font-bold leading-none text-white/[0.08] text-[110px] md:text-[170px] select-none pointer-events-none"
                >
                  {steps[4].number}
                </span>
                <div className="relative z-10">
                  <h3 className="font-title font-bold text-white text-[19px] md:text-[24px] leading-snug mb-2">
                    {steps[4].title}
                  </h3>
                  <p className="text-white/60 text-[15px] md:text-[17px] leading-relaxed max-w-xs">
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
