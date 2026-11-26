"use client";

import { fetchConCarga as fetch } from "@/lib/fetchConCarga";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { parseDescripcionPublicacion } from "@/FuncionesTranversales/PublicacionesCarrusel";
import { cfImageUrl } from "@/lib/cloudflare";
import { RUTA_AGENDAR } from "@/Componentes/NavbarRenzo";

const API = process.env.NEXT_PUBLIC_API_URL;

// Normaliza un registro de "Publicaciones Web" del dashboard. Hay registros con
// título propio y otros que solo traen descripción (a veces "Título||Texto" o JSON).
function normalizar(p, i) {
  const desc = parseDescripcionPublicacion(p.descripcionPublicaciones);
  const tituloPropio = p.tituloPublicaciones || p.titulo || "";
  return {
    id: p.id_publicaciones ?? i,
    titulo: tituloPropio || desc.title,
    texto: tituloPropio ? (p.descripcionPublicaciones || "") : desc.text,
    imagen: cfImageUrl(p.imagenPublicaciones_primera, "card"),
  };
}

export default function PublicacionesRenzo() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const carruselRef = useRef(null);
  const [enInicio, setEnInicio] = useState(true);
  const [enFinal, setEnFinal] = useState(false);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch(`${API}/publicaciones/seleccionarPublicaciones`, {
          method: "GET",
          headers: { Accept: "application/json" },
          mode: "cors",
        });
        const data = res.ok ? await res.json() : [];
        setPublicaciones(
          (Array.isArray(data) ? data : [])
            .filter((p) => p.estadoPublicacion == null || Number(p.estadoPublicacion) === 1)
            .map(normalizar),
        );
      } catch (error) {
        console.error("Error al obtener las publicaciones", error);
        setPublicaciones([]);
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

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
  }, [revisarPosicion, publicaciones, cargando]);

  function desplazar(direccion) {
    carruselRef.current?.scrollBy({
      left: carruselRef.current.clientWidth * 0.8 * direccion,
      behavior: "smooth",
    });
  }

  // Sin publicaciones activas la sección no se muestra.
  if (!cargando && publicaciones.length === 0) return null;

  return (
    <section
      id="publicaciones"
      className="scroll-mt-[96px] bg-white py-20 md:scroll-mt-[108px] md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 xl:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-3xl text-3xl leading-tight text-slate-900 sm:text-4xl">
              Conoce más antes de agendar.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
              Casos, tratamientos y novedades para que llegues informado a tu evaluación.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {publicaciones.length > 1 && (
              <div className="hidden gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => desplazar(-1)}
                  disabled={enInicio}
                  aria-label="Publicaciones anteriores"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 disabled:opacity-40"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => desplazar(1)}
                  disabled={enFinal}
                  aria-label="Publicaciones siguientes"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-slate-500 disabled:opacity-40"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
            <Link
              href={RUTA_AGENDAR}
              className="rounded-full bg-slate-900 px-7 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Agendar evaluación
            </Link>
          </div>
        </div>

        <div
          ref={carruselRef}
          className="hide-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 xl:-mx-12 xl:scroll-px-12 xl:px-12"
        >
          {cargando
            ? [1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-[380px] w-[85%] shrink-0 animate-pulse rounded-3xl border border-slate-200 bg-slate-100 sm:w-[340px]"
                />
              ))
            : publicaciones.map((p) => (
                <article
                  key={p.id}
                  className="flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fafc] shadow-sm sm:w-[340px]"
                >
                  <div className="relative aspect-[4/3] bg-slate-100">
                    {p.imagen ? (
                      <img
                        src={p.imagen}
                        alt={p.titulo || "Publicación"}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg leading-snug text-slate-900">{p.titulo}</h3>
                    {p.texto ? (
                      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600">{p.texto}</p>
                    ) : null}
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
