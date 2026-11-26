"use client";

import Image from "next/image";

export default function Seccion1() {
  return (
    <section id="doctor" className="scroll-mt-[96px] bg-white py-20 md:scroll-mt-[108px] md:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 xl:px-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center xl:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-[0_24px_70px_-38px_rgba(15,23,42,0.45)]">
            <Image
              src="/renzo1.png"
              alt="Dr. Renzo Tais"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover object-center"
            />
          </div>

          <div>
            <h2 className="text-3xl leading-tight text-slate-900 sm:text-4xl">
              Profesional de la medicina estética integral con enfoque regenerativo y no
              invasivo.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              El enfoque clínico se basa en evaluación personalizada, indicación honesta y
              seguimiento cercano. Cada procedimiento busca armonía facial/corporal,
              seguridad y resultados naturales en el tiempo.
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Cada plan se diseña según diagnóstico clínico, objetivos del paciente y
              combinación estratégica de tecnologías regenerativas no invasivas.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
