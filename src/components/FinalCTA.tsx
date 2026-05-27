"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { CTAButton } from "@/components/ui/CTAButton";
import Floating, { FloatingElement } from "@/components/ui/parallax-floating";

const galleryImages = [
  "/gallery-01.webp",
  "/gallery-02.webp",
  "/gallery-03.webp",
  "/gallery-04.webp",
  "/gallery-05.webp",
  "/gallery-06.webp",
  "/gallery-07.webp",
  "/gallery-08.webp",
  "/gallery-09.webp",
  "/gallery-10.webp",
  "/gallery-11.webp",
  "/gallery-12.webp",
];

export function FinalCTASection() {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    animate("img", { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.12) });
  }, []);

  return (
    <section
      ref={scope}
      className="relative w-full py-16 md:py-36 bg-[#0A1628] overflow-hidden"
    >
      {/* Floating background images */}
      <Floating sensitivity={-1} className="overflow-hidden hidden md:block">
        <FloatingElement depth={0.5} className="top-[6%] left-[5%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[0]}
            className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[4%] left-[25%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[1]}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>

        {/* Top right — espelho do topo esquerdo */}
        <FloatingElement depth={1} className="top-[4%] left-[72%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[3]}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>
        <FloatingElement depth={0.5} className="top-[6%] left-[88%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[4]}
            className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>

        {/* Middle — esquerdo e direito */}
        <FloatingElement depth={1} className="top-[38%] left-[8%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[5]}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[38%] left-[88%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[6]}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>

        {/* Bottom left */}

        <FloatingElement depth={1.5} className="top-[68%] left-[22%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[8]}
            className="w-28 h-36 md:w-36 md:h-48 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>

        {/* Bottom right — espelho do bottom esquerdo */}
        <FloatingElement depth={1.5} className="top-[68%] left-[72%]">
          <motion.img initial={{ opacity: 0 }} src={galleryImages[9]}
            className="w-28 h-36 md:w-36 md:h-48 object-cover rounded-xl hover:scale-105 duration-200 cursor-pointer transition-transform" />
        </FloatingElement>

      </Floating>

      {/* Foreground content */}
      <div className="relative z-10 container mx-auto px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8 md:mb-10"
          >
            <span className="inline-block text-[#00B8D9] font-semibold text-sm uppercase tracking-widest mb-4">
              Sua jornada começa agora
            </span>
            <h2 className="font-title text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5 md:mb-6">
              Tire sua habilitação náutica com quem mais entende do assunto.
            </h2>
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
              Mais de 500 alunos formados, 95% de aprovação nos exames oficiais e 15 anos de experiência na Baía de Todos os Santos. Sua habilitação está em boas mãos.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center items-center mb-6 md:mb-8"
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

        </div>
      </div>
    </section>
  );
}
