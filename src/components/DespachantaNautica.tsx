"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CTAButton } from "@/components/ui/CTAButton";

export default function DespachantaNautica() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="bg-[#0a0a0a] rounded-3xl overflow-hidden flex flex-col md:flex-row items-stretch max-w-7xl mx-auto"
        >
          {/* Left: text */}
          <div className="flex flex-col justify-center gap-5 p-10 md:p-14 md:w-1/2">
            <h2 className="font-title text-3xl md:text-4xl font-bold text-white leading-tight">
              Somos Despachantes Náuticos{" "}
              <span className="text-[#00B8D9]">credenciados da Marinha.</span>
            </h2>
            <p className="text-white/55 text-[15px] leading-relaxed">
              A Jet Salvador é despachante náutica credenciada pela Marinha do
              Brasil. Cuidamos de toda a documentação da sua embarcação:
              registro, habilitação, transferência e renovações: com agilidade,
              segurança e respaldo oficial para você navegar sem preocupações.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {[
                "Inscrição para exames (Arrais e Mestre)",
                "Transferência de propriedade de embarcação",
                "Renovação da Carteira de Habilitação (CHA)",
                "Inscrição inicial de embarcação nova",
                "Renovação do TIE/TIEM",
                "Segunda via da CHA",
                "Segunda via do TIE/TIEM",
                "Alteração de dados cadastrais",
                "Licença de Estação de Navio (Anatel)",
                "Agendamento de vistorias da Marinha",
                "Seguro Obrigatório (DPEM)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <svg className="flex-shrink-0 mt-0.5 w-4 h-4 text-[#00B8D9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-white/65 text-[13px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <CTAButton
                href="https://wa.me/557199891008?text=Vim%20do%20site%20e%20gostaria%20de%20entender%20mais"
                target="_blank"
                rel="noopener noreferrer"
                label="Falar com um despachante"
              />
            </div>
          </div>

          {/* Right: image */}
          <div className="relative md:w-1/2 min-h-[260px] md:min-h-0">
            <div className="absolute inset-4 md:inset-5 rounded-2xl overflow-hidden">
              <Image
                src="/seadoo_DPv2BqzDpaY_0.jpg"
                alt="Jet Salvador despachante náutica credenciada pela Marinha do Brasil"
                fill
                quality={90}
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
