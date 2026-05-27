"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";

const steps = [
  {
    number: "01",
    title: "Entre em contato pelo\nnosso WhatsApp",
    body: "Atendemos 24h por dia para te guiar sobre todas as etapas iniciais e darmos entrada na sua habilitação.",
  },
  {
    number: "02",
    title: "Acesse as aulas teóricas\nsem sair de casa",
    body: "Assista as aulas na modalidade online com professores oficiais da Marinha do Brasil do conforto da sua casa.",
  },
  {
    number: "03",
    title: "Chegue na prova\npreparado e confiante",
    body: "Com nosso método de alta aprovação, você faz a sua prova com a tranquilidade que um navegador deve ter.",
  },
  {
    number: "04",
    title: "Faça suas aulas\npráticas com Barretão",
    body: "Aprenda a navegar com quem entende e carrega o título de um dos melhores do Brasil.",
  },
  {
    number: "05",
    title: "Documento emitido, você agora\né um navegador moralizado!",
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
  const headerOpacity = useTransform(scrollYProgress, [0, 0.06, 0.14, 0.20], [0, 1, 1, 0]);
  const headerY      = useTransform(scrollYProgress, [0, 0.06, 0.14, 0.20], [30, 0, 0, -14]);

  // Steps: gap uniforme de 0.14 entre cada enter-start
  // crossfade: saída do atual coincide com entrada do próximo
  const s0Opacity = useTransform(scrollYProgress, [0.20, 0.27, 0.34, 0.41], [0, 1, 1, 0]);
  const s0Y       = useTransform(scrollYProgress, [0.20, 0.27, 0.34, 0.41], [22, 0, 0, -14]);

  const s1Opacity = useTransform(scrollYProgress, [0.34, 0.41, 0.48, 0.55], [0, 1, 1, 0]);
  const s1Y       = useTransform(scrollYProgress, [0.34, 0.41, 0.48, 0.55], [22, 0, 0, -14]);

  const s2Opacity = useTransform(scrollYProgress, [0.48, 0.55, 0.62, 0.69], [0, 1, 1, 0]);
  const s2Y       = useTransform(scrollYProgress, [0.48, 0.55, 0.62, 0.69], [22, 0, 0, -14]);

  const s3Opacity = useTransform(scrollYProgress, [0.62, 0.69, 0.76, 0.83], [0, 1, 1, 0]);
  const s3Y       = useTransform(scrollYProgress, [0.62, 0.69, 0.76, 0.83], [22, 0, 0, -14]);

  // Step 05: aparece, fica — keypoint em 1.0 garante sem fade-out
  const s4Opacity = useTransform(scrollYProgress, [0.76, 0.83, 1.0], [0, 1, 1]);
  const s4Y       = useTransform(scrollYProgress, [0.76, 0.83, 1.0], [22, 0, 0]);

  // CTA mobile: mesmo mecanismo do bloco 05, keypoints explícitos
  const ctaMobileOpacity = useTransform(scrollYProgress, [0, 0.76, 0.83, 1.0], [0, 0, 1, 1]);
  const ctaMobileY       = useTransform(scrollYProgress, [0, 0.76, 0.83, 1.0], [22, 22, 0, 0]);

  // CTA desktop: mesmo mecanismo do bloco 05, keypoints explícitos
  const ctaOpacity = useTransform(scrollYProgress, [0, 0.89, 0.97, 1.0], [0, 0, 1, 1]);
  const ctaY       = useTransform(scrollYProgress, [0, 0.89, 0.97, 1.0], [22, 22, 0, 0]);

  // Zoom leve progressivo na imagem de fundo (desktop)
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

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
      style={{ height: "750vh" }}
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">

        {/* Background image — locked in place */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            style={{ scale: bgScale }}
            className="absolute inset-0 hidden md:block"
          >
            <Image
              src="/222222222222222222.webp"
              alt="Casal se divertindo no jet ski"
              fill
              className="object-cover object-center"
              priority
            />
          </motion.div>
          {/* Mobile: com zoom igual ao desktop */}
          <motion.div style={{ scale: bgScale }} className="absolute inset-0 md:hidden">
            <Image
              src="/222222222222222222.webp"
              alt="Casal se divertindo no jet ski"
              fill
              className="object-cover object-[30%_70%]"
              priority
            />
          </motion.div>
          {/* Overlay mobile para legibilidade */}
          <div className="absolute inset-0 bg-black/45 md:bg-transparent" />
        </div>

        {/* Content panel */}
        <div className="container mx-auto px-6 md:px-16 flex justify-center md:justify-end">
          <div className="w-full md:max-w-[860px] md:mt-10">

            {/* Container compartilhado: H1 define a altura, steps ficam absolute em cima */}
            <div className="relative mb-4">

              {/* H1 — no fluxo normal, estabelece a altura do container */}
              <motion.div style={{ opacity: headerOpacity, y: headerY }}>
                <span className="inline-block text-white/60 font-semibold text-sm uppercase tracking-widest mb-2">
                  Passo a passo
                </span>
                <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Veja como é simples conquistar
                  <br />
                  o seu passaporte para o mar:
                </h2>
              </motion.div>

              {/* Steps 01–04 na mesma posição do H1 */}
              {steps.slice(0, 4).map((step, i) => (
                <motion.div
                  key={step.number}
                  style={{ opacity: stepAnims[i].opacity, y: stepAnims[i].y }}
                  className="absolute inset-0 flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-10"
                >
                  <span
                    aria-hidden
                    className="flex-shrink-0 font-title font-bold leading-none text-white/[0.08] text-[70px] md:text-[185px] select-none pointer-events-none"
                  >
                    {step.number}
                  </span>
                  <div className="w-full">
                    <h3 className="font-title font-bold text-white text-[19px] md:text-[33px] leading-snug mb-2 whitespace-pre-line">
                      {step.title}
                    </h3>
                    <p className="text-white/60 text-[15px] md:text-[21px] leading-relaxed md:max-w-md">
                      {step.body}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Step 05 na mesma posição */}
              <motion.div
                style={{ opacity: s4Opacity, y: s4Y }}
                className="absolute inset-0 flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-10"
              >
                <span
                  aria-hidden
                  className="flex-shrink-0 font-title font-bold leading-none text-white/[0.08] text-[70px] md:text-[185px] select-none pointer-events-none"
                >
                  {steps[4].number}
                </span>
                <div className="w-full">
                  <h3 className="font-title font-bold text-white text-[19px] md:text-[33px] leading-snug mb-2 whitespace-pre-line">
                    {steps[4].title}
                  </h3>
                  <p className="text-white/60 text-[15px] md:text-[21px] leading-relaxed md:max-w-md">
                    {steps[4].body}
                  </p>
                </div>
              </motion.div>

            </div>

            {/* CTA mobile — mesmo mecanismo do bloco 05 */}
            <motion.div style={{ opacity: ctaMobileOpacity, y: ctaMobileY }} className="block md:hidden mt-16">
              <CTAButton
                href="https://wa.me/5571991011008"
                target="_blank"
                rel="noopener noreferrer"
                label="Quero garantir minha vaga"
                size="sm"
              />
            </motion.div>

            {/* CTA desktop — mesmo comportamento do bloco 05 */}
            <motion.div style={{ opacity: ctaOpacity, y: ctaY }} className="hidden md:flex items-center gap-10">
              <span
                aria-hidden
                className="flex-shrink-0 font-title font-bold leading-none text-transparent text-[185px] select-none pointer-events-none"
              >
                05
              </span>
              <CTAButton
                href="https://wa.me/5571991011008"
                target="_blank"
                rel="noopener noreferrer"
                label="Quero garantir minha vaga"
              />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
