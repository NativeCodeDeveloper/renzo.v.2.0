"use client";

import { fetchConCarga as fetch } from "@/lib/fetchConCarga";
import { useState, useEffect } from "react";
import Image from "next/image";
import { parseDescripcionPublicacion } from "@/FuncionesTranversales/PublicacionesCarrusel";
import { cfImageUrl } from "@/lib/cloudflare";

const API = process.env.NEXT_PUBLIC_API_URL;

function SkeletonArea() {
  return <div className="aspect-[16/10] animate-pulse rounded-3xl border border-slate-200 bg-slate-100" />;
}

export default function Seccion1() {
  const [datapublicaciones, setDatapublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function llamarPublicaciones() {
      try {
        const res = await fetch(`${API}/publicaciones/seleccionarPublicaciones`, {
          method: "GET",
          headers: { Accept: "application/json" },
          mode: "cors",
        });
        const data = res.ok ? await res.json() : [];
        setDatapublicaciones(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error al obtener las publicaciones", err);
        setDatapublicaciones([]);
      } finally {
        setCargando(false);
      }
    }
    llamarPublicaciones();
  }, []);

  const cards = datapublicaciones
    .map((item) => ({
      id: item.id_publicaciones ?? item.titulo,
      title: item.titulo || parseDescripcionPublicacion(item.descripcionPublicaciones).title,
      image: cfImageUrl(item.imagenPublicaciones_primera, "full"),
    }))
    .filter((item) => item.image);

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

        {(cargando || cards.length > 0) && (
          <div className="mt-20 md:mt-24">
            <h3 className="max-w-3xl text-3xl leading-tight text-slate-900 sm:text-4xl">
              Resultados naturales y armónicos.
            </h3>

            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {cargando
                ? [1, 2, 3].map((n) => <SkeletonArea key={n} />)
                : cards.map((item) => (
                    <article
                      key={item.id}
                      className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fafc] shadow-sm"
                    >
                      <div className="relative aspect-[16/10]">
                        <img
                          src={item.image}
                          alt={item.title || "Resultado de tratamiento"}
                          loading="lazy"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </article>
                  ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
