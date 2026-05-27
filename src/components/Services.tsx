"use client";

import Image from "next/image";
import { motion } from "framer-motion";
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
  return (
    <section id="processo" className="relative w-full min-h-screen md:min-h-[120vh] flex items-start overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/222222222222222222.webp"
          alt="Casal se divertindo no jet ski"
          fill
          className="object-cover object-center"
        />
        {/* Overlay only on mobile for legibility */}
        <div className="absolute inset-0 bg-black/50 md:bg-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-16 pt-24 pb-16 md:pt-36 md:pb-16 flex justify-center md:justify-end">
        <div className="w-full md:max-w-4xl">

          {/* Header */}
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
            <h2 className="font-title text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Veja como é simples conquistar
              <br className="hidden md:block" />
              {" "}o seu passaporte para o mar
            </h2>
          </motion.div>

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-4 mb-3">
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
                  <h3 className="font-title font-bold text-white text-[16px] md:text-[17px] leading-snug mb-0.5">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-[14px] md:text-[15px] leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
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
