"use client";

import Image from "next/image";
import Link from "next/link";
import ResenasRenzo from "@/Componentes/ResenasRenzo";
import { RUTA_AGENDAR } from "@/Componentes/NavbarRenzo";

const tratamientos = [
  "Scizer",
  "Emsculpt Neo",
  "Ultraformer MPT",
  "Volnewmer",
  "Láser CO₂",
  "Blefaroplastia no quirúrgica con Láser CO₂",
  "Armonización facial no invasiva",
  "Armonización genital masculina y femenina no invasiva",
  "Bioestimulación facial y corporal",
];

export default function DrRenzoTaisPage() {
  return (
    <main className="bg-[#f6f7fb] text-slate-900">
      <section className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 pt-16 md:px-10 md:pb-24 md:pt-24 lg:grid-cols-[1fr_1.15fr] lg:items-center xl:gap-16 xl:px-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/70 bg-slate-100 shadow-[0_24px_70px_-38px_rgba(15,23,42,0.5)]">
          <Image
            src="/renzo2.png"
            alt="Dr. Renzo Tais"
            fill
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div>
          <h1 className="text-4xl leading-tight sm:text-5xl">
            Médico Cirujano con enfoque regenerativo y no invasivo.
          </h1>

          <div className="mt-7 space-y-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              Soy el Dr. Renzo Tais, Médico Cirujano, especialista en Medicina Estética
              (Universidad de Buenos Aires) y especialista en Nefrología.
            </p>
            <p>
              Mi enfoque combina evaluación médica rigurosa, medicina estética regenerativa
              y técnicas no invasivas para lograr resultados naturales y armónicos.
            </p>
            <p>
              La atención es cercana y adaptada a cada caso, priorizando seguridad,
              bienestar y seguimiento clínico continuo.
            </p>
            <p>
              Atiendo en Providencia, Santiago de Chile, y te acompaño en cada etapa del
              tratamiento para que vivas una experiencia profesional y confiable.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contacto"
              className="inline-flex rounded-full bg-slate-900 px-7 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Enviar consulta ahora
            </Link>
            <Link
              href={RUTA_AGENDAR}
              className="inline-flex rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-400"
            >
              Agendar evaluación
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24 md:px-10 md:pb-28 xl:px-12">
        <h2 className="text-4xl leading-tight sm:text-5xl">Acerca de mí</h2>

        <div className="mt-7 max-w-4xl space-y-5 text-sm leading-relaxed text-slate-600 sm:text-base">
          <p>
            Inicié mi formación de Medicina en el 2005, siendo ya 12 años que soy Médico; me
            gradué en la Universidad Nacional de Córdoba, Argentina. Luego de 1 año viviendo en
            Nueva Zelanda, regresé para formarme como Médico especialista en Nefrología y Medio
            Interno. Ya en el 2016 encontré mi segunda pasión, la Medicina Estética. Realicé mi
            formación de postgrado en la Universidad de Buenos Aires y en la Sociedad Argentina de
            Clínica Estética.
          </p>
          <p>
            Desde entonces encontré un mundo donde el Arte y la Ciencia se fusionan, en el que
            encontrar la belleza en cada persona y potenciarla para lograr que se sientan a gusto
            con su apariencia, logren aceptar sus rasgos y mejorar aquellos que le quitan
            seguridad, ha sido mi objetivo principal.
          </p>
          <p>
            Fue allí que en el 2018 fundé Tais Medicina Estética, donde inicié con tratamientos
            mínimamente invasivos de Armonización Facial con Ácido Hialurónico, Bioestimuladores,
            así como también tratamientos con tecnología premium como Ultraformer, Scizer,
            Emsculpt, entre otros. Actualmente, incorporo protocolos avanzados como Volnewmer,
            Láser de CO2 y Blefaroplastia no quirúrgica con Láser de CO2 para tratamientos faciales
            y corporales personalizados.
          </p>
          <p>
            Me fui capacitando de manera continua con KOL en áreas específicas con el Dr. Fernando
            Silik, el dermatólogo Dr. Daniel Muszalski, Dr. Sergio Escobar (fundador del BAAS), Dra.
            Verónica Muchnik (reconocida por su manejo en cánulas en tratamientos faciales), entre
            otros.
          </p>
          <p>
            En el año 2023, luego de tanto tiempo de esfuerzo, decidí mudarme a Chile, donde aprobé
            el examen Eunacom con un 80% e inicié nuevas capacitaciones con expertos en el área de
            Medicina Estética, ya que la formación continua es imprescindible para brindar
            tratamientos seguros y con respaldo científico.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24 md:px-10 md:pb-28 xl:px-12">
        <h2 className="text-3xl leading-tight text-slate-900 sm:text-4xl">
          Servicios destacados
        </h2>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Procedimientos médicos para rostro y cuerpo, con protocolos modernos y objetivos
          realistas definidos junto a cada paciente.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tratamientos.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <ResenasRenzo />
    </main>
  );
}
