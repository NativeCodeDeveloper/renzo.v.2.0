"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import AgregarResenaModal from "@/Componentes/AgregarResenaModal";
import { useTodasLasResenas } from "@/hooks/useResenas";

function nombreAutor(r) {
  const paciente = [r.nombrePaciente, r.apellidoPaciente].filter(Boolean).join(" ").trim();
  const invitado = [r.nombre_invitado, r.apellido_invitado].filter(Boolean).join(" ").trim();
  return paciente || invitado || "Paciente";
}

function Estrellas({ valor, tamano = 16 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${valor} de 5 estrellas`} role="img">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={tamano}
          strokeWidth={1.5}
          className={n <= valor ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}
        />
      ))}
    </div>
  );
}

function TarjetaResena({ resena }) {
  const autor = nombreAutor(resena);
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-[#f8fafc] p-7 shadow-sm">
      <div className="flex items-center justify-between">
        <Estrellas valor={Number(resena.rating) || 0} />
        <Quote className="h-6 w-6 text-slate-300" aria-hidden="true" />
      </div>
      <p className="mt-5 line-clamp-6 flex-1 text-[15px] leading-relaxed text-slate-700">
        {resena.comentario}
      </p>
      <div className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-5">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white"
        >
          {autor.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">{autor}</p>
          <p className="truncate text-xs text-slate-500">
            {resena.nombreProfesional ? `Paciente de ${resena.nombreProfesional}` : "Paciente"}
          </p>
        </div>
      </div>
    </article>
  );
}

function SkeletonResena() {
  return (
    <div className="h-[280px] w-[85%] shrink-0 animate-pulse rounded-3xl border border-slate-200 bg-slate-100 sm:w-[340px]" />
  );
}

export default function ResenasRenzo() {
  const { resenas, cargando, recargar } = useTodasLasResenas();
  const [modalAbierto, setModalAbierto] = useState(false);
  const carruselRef = useRef(null);
  const [enInicio, setEnInicio] = useState(true);
  const [enFinal, setEnFinal] = useState(false);

  const total = resenas.length;
  const promedio = total
    ? resenas.reduce((suma, r) => suma + (Number(r.rating) || 0), 0) / total
    : 0;

  const revisarPosicion = useCallback(() => {
    const el = carruselRef.current;
    if (!el) return;
    setEnInicio(el.scrollLeft < 10);
    setEnFinal(el.scrollWidth - el.scrollLeft - el.clientWidth < 10);
  }, []);

  useEffect(() => {
    const el = carruselRef.current;
    if (!el) return;
    revisarPosicion();
    el.addEventListener("scroll", revisarPosicion, { passive: true });
    window.addEventListener("resize", revisarPosicion);
    return () => {
      el.removeEventListener("scroll", revisarPosicion);
      window.removeEventListener("resize", revisarPosicion);
    };
  }, [revisarPosicion, resenas, cargando]);

  function desplazar(direccion) {
    const el = carruselRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth * 0.8 * direccion, behavior: "smooth" });
  }

  return (
    <section
      id="testimonios"
      className="scroll-mt-[96px] bg-white py-20 md:scroll-mt-[108px] md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 xl:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-3xl text-3xl leading-tight text-slate-900 sm:text-4xl">
              Lo que dicen nuestros pacientes.
            </h2>
            {total > 0 && (
              <div className="mt-5 flex items-center gap-3">
                <Estrellas valor={Math.round(promedio)} tamano={18} />
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-900">{promedio.toFixed(1)}</span> de 5
                  · {total} {total === 1 ? "testimonio" : "testimonios"}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {total > 1 && (
              <div className="hidden gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => desplazar(-1)}
                  disabled={enInicio}
                  aria-label="Testimonios anteriores"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 disabled:opacity-40"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => desplazar(1)}
                  disabled={enFinal}
                  aria-label="Testimonios siguientes"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 disabled:opacity-40"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setModalAbierto(true)}
              className="rounded-full bg-slate-900 px-7 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Dejar mi testimonio
            </button>
          </div>
        </div>

        {!cargando && total === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-[#f8fafc] px-6 py-14 text-center">
            <p className="text-base text-slate-600">
              Aún no hay testimonios publicados. Si ya te atendiste, cuéntanos tu experiencia.
            </p>
          </div>
        ) : (
          <div
            ref={carruselRef}
            className="hide-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 xl:-mx-12 xl:scroll-px-12 xl:px-12"
          >
            {cargando
              ? [1, 2, 3].map((n) => <SkeletonResena key={n} />)
              : resenas.map((r) => (
                  <div key={r.id_resena} className="w-[85%] shrink-0 snap-start sm:w-[340px]">
                    <TarjetaResena resena={r} />
                  </div>
                ))}
          </div>
        )}
      </div>

      <AgregarResenaModal
        open={modalAbierto}
        onClose={() => setModalAbierto(false)}
        onSuccess={recargar}
      />
    </section>
  );
}
