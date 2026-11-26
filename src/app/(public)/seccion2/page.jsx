"use client";

import { fetchConCarga as fetch } from "@/lib/fetchConCarga";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { cfImageUrl } from "@/lib/cloudflare";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Seccion2() {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);
  const [dataPublicaciones, setDataPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarCards() {
      try {
        const res = await fetch(`${API}/publicacionesTituloDetalle/seleccionarPublicacionesTituloDetalle`, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        const data = res.ok ? await res.json() : [];
        // Solo los tratamientos activos (los desactivados en el dashboard no se publican).
        setDataPublicaciones(
          (Array.isArray(data) ? data : []).filter(
            (t) => t.publicacionesTituloDescripcion_estado == null || Number(t.publicacionesTituloDescripcion_estado) === 1,
          ),
        );
      } catch (error) {
        console.error("Error cargando los tratamientos destacados", error);
        setDataPublicaciones([]);
      } finally {
        setCargando(false);
      }
    }
    cargarCards();
  }, []);

  // Las imágenes se recortan en el dashboard a 4:5 (SECCION2_CARD_ASPECT), por eso la tarjeta usa ese formato.
  // Los puntos siguen al slide visible (en el sitio anterior quedaban fijos en el primero).
  useEffect(() => {
    if (!api) return;
    const actualizar = () => setCurrent(api.selectedScrollSnap());
    actualizar();
    api.on("select", actualizar);
    api.on("reInit", actualizar);
    return () => {
      api.off("select", actualizar);
      api.off("reInit", actualizar);
    };
  }, [api]);

  const snaps = api?.scrollSnapList().length ?? dataPublicaciones.length;

  return (
    <section
      id="procedimientos"
      className="scroll-mt-[96px] bg-[#f3f5f9] py-20 md:scroll-mt-[108px] md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10 xl:px-12">
        <h2 className="max-w-4xl text-3xl leading-tight text-slate-900 sm:text-4xl">
          Tecnologías destacadas para resultados regenerativos, seguros y no invasivos.
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600">
          Protocolos personalizados con Scizer, Emsculpt Neo, Ultraformer MPT, Volnewmer,
          Láser de CO2 y Blefaroplastia no quirúrgica con Láser de CO2.
        </p>

        {(cargando || dataPublicaciones.length > 0) && (
          <div className="mt-12 overflow-hidden rounded-[2.1rem] border border-white/70 bg-white p-5 shadow-[0_22px_80px_-44px_rgba(15,23,42,0.5)] sm:p-6 md:p-8">
            {cargando ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className={`aspect-[4/5] animate-pulse rounded-3xl bg-slate-100 ${n > 1 ? "hidden md:block" : ""} ${n > 2 ? "md:hidden xl:block" : ""}`}
                  />
                ))}
              </div>
            ) : (
              <>
                <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="w-full">
                  <CarouselContent className="-ml-5">
                    {dataPublicaciones.map((card, index) => (
                      <CarouselItem
                        key={card.id_publicacionesTituloDescripcion ?? `${card.publicacionesTitulo}-${index}`}
                        className="basis-full pl-5 md:basis-1/2 xl:basis-1/3"
                      >
                        <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fafc]">
                          <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                            {card.publicacionesTituloDescripcionImagen ? (
                              <img
                                src={cfImageUrl(card.publicacionesTituloDescripcionImagen, "card")}
                                alt={card.publicacionesTitulo || "Tratamiento"}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                            ) : null}
                          </div>
                          <div className="p-6 sm:p-7">
                            <h3 className="text-xl leading-tight text-slate-900">{card.publicacionesTitulo}</h3>
                            <p className="mt-4 text-sm leading-relaxed text-slate-600">
                              {card.publicacionesDescripcion}
                            </p>
                          </div>
                        </article>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>

                {snaps > 1 && (
                  <div className="mt-7 flex items-center justify-center gap-2">
                    {Array.from({ length: snaps }).map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        aria-label={`Ir al slide ${index + 1}`}
                        aria-current={current === index}
                        onClick={() => api?.scrollTo(index)}
                        className={[
                          "h-2.5 rounded-full transition-all",
                          current === index ? "w-8 bg-slate-900" : "w-2.5 bg-slate-300 hover:bg-slate-400",
                        ].join(" ")}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
