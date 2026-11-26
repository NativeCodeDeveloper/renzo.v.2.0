import { CONTACTO_RESPALDO as c } from "@/lib/contactoClinica";

export const metadata = {
  title: "Términos y Condiciones",
};

const sections = [
  {
    title: "1. Identificación del prestador",
    body: [
      `${c.nombre}, Médico Cirujano especialista en Medicina Estética, presta servicios de medicina estética en ${c.direccion}.`,
      `Canales oficiales de contacto: ${c.email}, WhatsApp ${c.whatsapp} e Instagram ${c.instagramHandle}.`,
    ],
  },
  {
    title: "2. Alcance de los servicios",
    body: [
      "Los servicios comprenden procedimientos de medicina estética regenerativa y no invasiva, facial y corporal, entre ellos Scizer, Emsculpt Neo, Ultraformer MPT, Volnewmer, Láser de CO2, Blefaroplastia no quirúrgica con Láser de CO2, armonización facial y bioestimulación.",
      "Cada atención se adapta a la condición de salud, antecedentes y objetivos de cada paciente.",
    ],
  },
  {
    title: "3. Reserva, cambios y asistencia",
    body: [
      "Las reservas pueden gestionarse desde este sitio o por los canales oficiales publicados.",
      "Para reagendar o cancelar una hora solicitamos aviso con al menos 24 horas de anticipación.",
      "La inasistencia sin aviso puede afectar la disponibilidad de nuevas reservas.",
    ],
  },
  {
    title: "4. Evaluación previa y plan personalizado",
    body: [
      "Antes de iniciar un procedimiento se realiza una evaluación médica para determinar su pertinencia clínica y las recomendaciones del caso.",
      "Los resultados pueden variar según condiciones individuales, adherencia y controles indicados.",
    ],
  },
  {
    title: "5. Consentimiento informado",
    body: [
      "Todo procedimiento que lo requiera se realiza con consentimiento informado y explicación de beneficios, cuidados y posibles riesgos.",
      "El paciente debe informar antecedentes médicos, medicamentos y condiciones relevantes para su seguridad.",
    ],
  },
  {
    title: "6. Pagos y comprobantes",
    body: [
      "Los valores, medios de pago disponibles y condiciones comerciales vigentes se informan al momento de la reserva o atención.",
      "Los comprobantes correspondientes se emiten según la normativa tributaria chilena aplicable.",
    ],
  },
  {
    title: "7. Privacidad y datos personales",
    body: [
      "Los datos entregados por pacientes y usuarios se utilizan exclusivamente para la gestión de atenciones, contacto, seguimiento y cumplimiento legal.",
      "Se adoptan medidas razonables de resguardo y confidencialidad conforme a la normativa chilena vigente.",
      `Puedes solicitar la actualización o eliminación de tus datos escribiendo a ${c.email}.`,
    ],
  },
  {
    title: "8. Testimonios",
    body: [
      "Los testimonios publicados en este sitio son enviados voluntariamente por pacientes y reflejan experiencias individuales; no constituyen una garantía de resultados.",
      "Nos reservamos el derecho de no publicar o retirar testimonios con contenido ofensivo, datos sensibles de terceros o información que no corresponda a una atención real.",
    ],
  },
  {
    title: "9. Propiedad intelectual",
    body: [
      `Los contenidos del sitio, incluyendo textos, imágenes, identidad visual y materiales informativos, son de uso exclusivo de ${c.nombre} o sus titulares.`,
      "No está permitido copiar, reproducir o distribuir contenido sin autorización previa y por escrito.",
    ],
  },
  {
    title: "10. Modificaciones y vigencia",
    body: [
      "Estos términos pueden actualizarse para reflejar cambios operativos, legales o de servicio.",
      "La versión publicada en esta página es la vigente y reemplaza versiones anteriores.",
    ],
  },
  {
    title: "11. Legislación aplicable",
    body: [
      "Estos términos se interpretan conforme a las leyes de la República de Chile.",
      "Cualquier controversia será conocida por los tribunales competentes en Chile.",
    ],
  },
];

export default function TerminosYCondiciones() {
  return (
    <main className="bg-[#f6f7fb] text-slate-900">
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(148,163,184,0.2),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.14),transparent_42%)]" />

        <div className="relative mx-auto w-full max-w-4xl px-6 md:px-10">
          <h1 className="text-4xl leading-tight sm:text-5xl">Términos y Condiciones</h1>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Documento informativo sobre el uso del sitio, reservas y condiciones generales de
            atención. Última actualización: noviembre de 2026.
          </p>

          <div className="mt-10 space-y-4">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-3xl border border-white/80 bg-white p-6 shadow-[0_18px_50px_-38px_rgba(15,23,42,0.45)] sm:p-7"
              >
                <h2 className="text-lg text-slate-900 sm:text-xl">{section.title}</h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
