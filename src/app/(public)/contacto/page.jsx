"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchConCarga as fetch } from "@/lib/fetchConCarga";
import { toast } from "react-hot-toast";
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useContactoClinica } from "@/hooks/useContactoClinica";
import { RUTA_AGENDAR } from "@/Componentes/NavbarRenzo";

const API = process.env.NEXT_PUBLIC_API_URL;
const MENSAJE_MAX = 1000;
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const HORARIO = [
  ["Lunes a viernes", "9:00 – 19:00"],
  ["Sábado", "10:00 – 14:00"],
  ["Domingo", "Cerrado"],
];

function canales(contacto) {
  return [
    {
      titulo: "WhatsApp",
      valor: contacto.whatsapp,
      href: contacto.whatsappUrl,
      accion: "Escribir",
      icono: MessageCircle,
    },
    {
      titulo: "Correo",
      valor: contacto.email,
      href: contacto.emailUrl,
      accion: "Enviar correo",
      icono: Mail,
    },
    {
      titulo: "Instagram",
      valor: contacto.instagramHandle,
      href: contacto.instagramUrl,
      accion: "Ver perfil",
      icono: Instagram,
    },
    {
      titulo: "Ubicación",
      valor: contacto.direccion,
      href: null,
      icono: MapPin,
    },
  ];
}

function Campo({ id, etiqueta, ayuda, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {etiqueta}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      ) : ayuda ? (
        <p className="mt-1.5 text-xs text-slate-500">{ayuda}</p>
      ) : null}
    </div>
  );
}

const estiloInput =
  "w-full rounded-xl border bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5";

export default function ContactoPage() {
  const contacto = useContactoClinica();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errores, setErrores] = useState({});

  function validar() {
    const e = {};
    if (!nombre.trim()) e.nombre = "Escribe tu nombre.";
    if (!email.trim()) e.email = "Escribe tu correo.";
    else if (!EMAIL_VALIDO.test(email.trim())) e.email = "Revisa el formato del correo.";
    if (!mensaje.trim()) e.mensaje = "Cuéntanos brevemente tu consulta.";
    setErrores(e);
    return Object.keys(e).length === 0;
  }

  async function enviarCorreo(evento) {
    evento.preventDefault();
    if (enviando || !validar()) return;

    setEnviando(true);
    try {
      const res = await fetch(`${API}/correo/contacto`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre: nombre.trim(), email: email.trim(), mensaje: mensaje.trim() }),
        mode: "cors",
        cache: "no-cache",
      });

      if (!res.ok) {
        return toast.error("No se pudo enviar tu solicitud. Intenta nuevamente.");
      }

      const respuestaBackend = await res.json();

      if (respuestaBackend.message === true) {
        setNombre("");
        setEmail("");
        setMensaje("");
        setEnviado(true);
        return toast.success("Tu consulta fue enviada correctamente.");
      }

      setErrores({ email: "El correo no es válido. Verifícalo e intenta otra vez." });
      return toast.error("Correo no válido. Verifica e intenta otra vez.");
    } catch (error) {
      console.error(error);
      return toast.error("Ocurrió un error inesperado. Intenta nuevamente.");
    } finally {
      setEnviando(false);
    }
  }

  const borde = (campo) => (errores[campo] ? "border-red-300" : "border-slate-200");

  return (
    <main className="bg-[#f6f7fb] text-slate-900">
      {/* Encabezado */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(148,163,184,0.18),transparent_40%),radial-gradient(circle_at_90%_10%,rgba(59,130,246,0.08),transparent_45%)]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 md:px-10 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end xl:px-12">
          <div>
            <h1 className="text-4xl leading-[1.05] text-slate-900 sm:text-5xl lg:text-6xl">
              Conversemos sobre tu evaluación.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Resolvemos tus dudas sobre procedimientos, evaluación inicial y tiempos estimados.
              Escríbenos por el canal que prefieras o deja tu mensaje y te responderemos a la
              brevedad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contacto.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
              >
                <MessageCircle className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
              <Link
                href={RUTA_AGENDAR}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-500"
              >
                <CalendarCheck className="h-4 w-4" />
                Agendar evaluación
              </Link>
            </div>
          </div>

          <div className="hidden items-center gap-4 rounded-3xl border border-slate-200 bg-[#f8fafc] p-5 lg:flex">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
              <Image src="/renzo2.png" alt="Dr. Renzo Tais" fill sizes="80px" className="object-cover object-top" />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">Dr. Renzo Tais</p>
              <p className="mt-1 text-sm leading-snug text-slate-600">
                Médico Cirujano · Medicina Estética (UBA) · Nefrología
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                {contacto.direccion}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 md:px-10 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-10 xl:px-12">
        {/* Canales y horario */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_50px_-40px_rgba(15,23,42,0.5)]">
            <h2 className="border-b border-slate-100 px-6 py-5 text-lg text-slate-900 sm:px-7">
              Canales de atención
            </h2>
            <ul className="divide-y divide-slate-100">
              {canales(contacto).map((c) => {
                const Icono = c.icono;
                const contenido = (
                  <>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                      <Icono className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-slate-500">{c.titulo}</span>
                      <span className="mt-0.5 block break-words text-[15px] font-medium text-slate-900">
                        {c.valor}
                      </span>
                    </span>
                    {c.href ? (
                      <span className="hidden shrink-0 items-center gap-1 text-sm font-medium text-slate-500 transition group-hover:text-slate-900 sm:inline-flex">
                        {c.accion}
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    ) : null}
                  </>
                );
                return (
                  <li key={c.titulo}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                        className="group flex items-center gap-4 px-6 py-4 transition hover:bg-slate-50 sm:px-7"
                      >
                        {contenido}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 px-6 py-4 sm:px-7">{contenido}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.5)] sm:p-7">
            <h2 className="flex items-center gap-2 text-lg text-slate-900">
              <Clock3 className="h-5 w-5 text-slate-500" />
              Horario de atención
            </h2>
            <dl className="mt-5 divide-y divide-slate-100 text-[15px]">
              {HORARIO.map(([dia, horas]) => (
                <div key={dia} className="flex items-center justify-between py-3">
                  <dt className="text-slate-600">{dia}</dt>
                  <dd className={horas === "Cerrado" ? "text-slate-400" : "font-medium text-slate-900"}>
                    {horas}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="flex items-start gap-3 px-1 text-sm leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            Para resguardar la privacidad de nuestros pacientes, la dirección exacta se entrega al
            confirmar la evaluación.
          </p>
        </div>

        {/* Formulario */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-45px_rgba(15,23,42,0.5)] sm:p-8 lg:p-10">
          {enviado ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h2 className="mt-6 text-3xl leading-tight text-slate-900">Recibimos tu mensaje.</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                Te responderemos a la brevedad al correo que nos indicaste. Si tu consulta es
                urgente, escríbenos por WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setEnviado(false)}
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-800 transition hover:border-slate-500"
                >
                  Enviar otro mensaje
                </button>
                <Link
                  href="/"
                  className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  Volver al inicio
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-2xl leading-tight text-slate-900 sm:text-3xl">Déjanos tu mensaje</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Si prefieres que te contactemos por WhatsApp o llamada, indícalo en el mensaje.
              </p>

              <form className="mt-8 space-y-5" onSubmit={enviarCorreo} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Campo id="nombre" etiqueta="Nombre" error={errores.nombre}>
                    <input
                      id="nombre"
                      autoComplete="name"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value.slice(0, 120))}
                      placeholder="Camila Pérez"
                      aria-invalid={!!errores.nombre}
                      aria-describedby={errores.nombre ? "nombre-error" : undefined}
                      className={`${estiloInput} h-12 ${borde("nombre")}`}
                    />
                  </Campo>

                  <Campo id="email" etiqueta="Correo electrónico" error={errores.email}>
                    <input
                      id="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value.slice(0, 160))}
                      placeholder="correo@ejemplo.com"
                      aria-invalid={!!errores.email}
                      aria-describedby={errores.email ? "email-error" : undefined}
                      className={`${estiloInput} h-12 ${borde("email")}`}
                    />
                  </Campo>
                </div>

                <Campo
                  id="mensaje"
                  etiqueta="Mensaje"
                  error={errores.mensaje}
                  ayuda={`${mensaje.length}/${MENSAJE_MAX} caracteres`}
                >
                  <textarea
                    id="mensaje"
                    rows={6}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value.slice(0, MENSAJE_MAX))}
                    placeholder="Cuéntanos qué tratamiento te interesa o qué te gustaría mejorar."
                    aria-invalid={!!errores.mensaje}
                    aria-describedby={errores.mensaje ? "mensaje-error" : undefined}
                    className={`${estiloInput} resize-none py-3 ${borde("mensaje")}`}
                  />
                </Campo>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-slate-500 sm:max-w-xs">
                    Usaremos tus datos solo para responder esta consulta. Ver{" "}
                    <Link href="/terminosCondiciones" className="underline underline-offset-2 hover:text-slate-800">
                      términos y condiciones
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={enviando}
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-slate-900 px-8 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {enviando ? "Enviando..." : "Enviar mensaje"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
