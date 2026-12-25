import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Phone, MapPin, Clock, CheckCircle, IdentificationCard, FirstAidKit, ArrowRight, Question } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";
import { JsonLdBreadcrumb, JsonLdFAQ } from "@/components/seo/json-ld";

import { metaUnica } from "@/lib/meta-unica";
type Props = {
  params: Promise<{ locale: string }>;
};

const COPY = {
  "es": {
    "title": "Clínica Sin Cita Houston Abierta 9 AM-9 PM | Walk-In",
    "description": "Clínica hispana abierta sin cita previa en Houston, todos los días de 9 AM a 9 PM. Atención en español, cerca de mí. Walk-in clinic en Lawndale St.",
    "h1": "Clínica Sin Cita en el East End de Houston (Lawndale St)",
    "subtitle": "En Nueva Salud Lawndale no hay que apartar hora: abrimos de 9 AM a 9 PM los siete días y te atendemos en español.",
    "hoursHeading": "Horario walk-in",
    "hoursDays": [
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
      "Domingo"
    ],
    "hoursLabel": "9:00 AM – 9:00 PM",
    "hoursNote": "Ven a la hora que te quede mejor entre las 9 AM y las 9 PM.",
    "servicesHeading": "Motivos de consulta que vemos al momento",
    "servicesIntro": "Si vienes por alguno de estos motivos, te atendemos el mismo día en Lawndale St y recibes tus resultados rápido:",
    "services": [
      {
        "name": "Papanicolaou y salud de la mujer",
        "slug": "ginecologia"
      },
      {
        "name": "Tos, congestión, flu y COVID",
        "slug": "enfermedades-respiratorias"
      },
      {
        "name": "Pruebas de sangre con resultados rápidos",
        "slug": "examenes-sangre"
      },
      {
        "name": "Examen DOT para choferes",
        "slug": "examen-dot"
      },
      {
        "name": "Examen físico escolar, deportivo o laboral",
        "slug": "examen-fisico-escolar"
      },
      {
        "name": "Vacunas de flu y tétanos",
        "slug": "vacunas"
      },
      {
        "name": "Infección de orina",
        "slug": "infecciones-urinarias"
      },
      {
        "name": "Control de diabetes, hipertensión y colesterol alto",
        "slug": "condiciones-cronicas"
      }
    ],
    "servicesNote": "El examen de inmigración I-693 está temporalmente pausado hasta nuevo aviso. Para otros estudios especializados, llama antes de venir y te decimos si se hacen ese día.",
    "howHeading": "¿Qué pasa cuando llegas?",
    "howSteps": [
      "Entras a la clínica en cualquier momento del horario, de 9 AM a 9 PM.",
      "Te registras en el mostrador con una identificación.",
      "Pasas con el equipo médico, que decide si necesitas análisis.",
      "Recibe tu plan de tratamiento en la consulta y tus resultados de laboratorio rápido."
    ],
    "bringHeading": "Para que tu visita sea más ágil, trae",
    "bringItems": [
      "Tu ID, licencia o pasaporte",
      "Las medicinas que estás tomando (o una foto de las cajas)",
      "Tu tarjeta de vacunas, si la tienes a mano",
      "Análisis recientes, si te hicieron alguno"
    ],
    "bringNote": "No es requisito tener seguro médico. Atendemos sin necesidad de seguro.",
    "locationHeading": "Ubicación",
    "locationCta": "Cómo llegar",
    "callCta": "Llamar ahora",
    "finalCta": "Te esperamos hoy en Lawndale St",
    "finalCtaText": "Abierto hasta las 9 PM. Llegas, te registras y te atiende un equipo que habla tu idioma.",
    "breadcrumbs": [
      {
        "name": "Inicio",
        "path": ""
      },
      {
        "name": "Walk-in / Sin cita",
        "path": "/walk-in"
      }
    ],
    "faqHeading": "Lo que más nos preguntan",
    "faqs": [
      {
        "question": "¿Hace falta cita?",
        "answer": "No. En Lawndale atendemos conforme llegan los pacientes, todos los días de 9 AM a 9 PM."
      },
      {
        "question": "¿Aceptan pacientes sin seguro médico?",
        "answer": "Sí. Atendemos a todos los pacientes; no necesitas seguro médico. Ofrecemos precios accesibles de pago directo para pacientes sin seguro."
      },
      {
        "question": "¿Están abiertos el domingo?",
        "answer": "Sí. Sábado y domingo abrimos igual, de 9 AM a 9 PM."
      },
      {
        "question": "¿Hablan español?",
        "answer": "Sí, todo el personal. Si prefieres inglés, también te atendemos en inglés."
      },
      {
        "question": "¿Ven a niños?",
        "answer": "Sí, atendemos niños y adultos sin cita. Para atención pediátrica especializada, llama antes y te confirmamos si el equipo médico está disponible."
      },
      {
        "question": "¿Qué formas de pago manejan?",
        "answer": "Aceptamos efectivo, tarjetas de crédito y débito. No trabajamos con seguros médicos: ofrecemos precios accesibles de pago directo."
      },
      {
        "question": "¿Cómo llego a la clínica?",
        "answer": `Estamos en ${CONTACT_INFO.address}, ${CONTACT_INFO.city} ${CONTACT_INFO.state} ${CONTACT_INFO.zip}. Llame al ${CONTACT_INFO.phoneFormatted} si necesita indicaciones.`
      }
    ]
  },
  "en": {
    "title": "Walk-in Clinic Houston Open 9 AM-9 PM | No Appointment",
    "description": "Hispanic walk-in clinic in Houston, open 7 days a week 9 AM - 9 PM. Spanish-speaking care near you, no appointment needed. Located on Lawndale St.",
    "h1": "Walk-in Clinic in Houston's East End (Lawndale St)",
    "subtitle": "At Nueva Salud Lawndale there's no time to reserve: we open 9 AM to 9 PM all seven days and see you in Spanish.",
    "hoursHeading": "Walk-in hours",
    "hoursDays": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "hoursLabel": "9:00 AM – 9:00 PM",
    "hoursNote": "Come at whatever time works best between 9 AM and 9 PM.",
    "servicesHeading": "Reasons for a visit we handle on the spot",
    "servicesIntro": "If you come for any of these reasons, we see you the same day on Lawndale St and you get fast results:",
    "services": [
      {
        "name": "Pap smear and women's health",
        "slug": "ginecologia"
      },
      {
        "name": "Cough, congestion, flu and COVID",
        "slug": "enfermedades-respiratorias"
      },
      {
        "name": "Blood tests with fast results",
        "slug": "examenes-sangre"
      },
      {
        "name": "DOT exam for drivers",
        "slug": "examen-dot"
      },
      {
        "name": "School, sports or work physical",
        "slug": "examen-fisico-escolar"
      },
      {
        "name": "Flu and tetanus shots",
        "slug": "vacunas"
      },
      {
        "name": "Urine infection",
        "slug": "infecciones-urinarias"
      },
      {
        "name": "Diabetes, hypertension and high cholesterol control",
        "slug": "condiciones-cronicas"
      }
    ],
    "servicesNote": "The I-693 immigration medical exam is temporarily paused until further notice. For other specialized tests, call before you come and we will tell you if they can be done that day.",
    "howHeading": "What happens when you arrive?",
    "howSteps": [
      "You enter the clinic at any point during hours, 9 AM to 9 PM.",
      "You register at the counter with an ID.",
      "You see the medical team, which decides whether you need tests.",
      "Get your care plan at the visit and your lab results quickly."
    ],
    "bringHeading": "To speed up your visit, bring",
    "bringItems": [
      "Your ID, license or passport",
      "The medicines you're taking (or a photo of the boxes)",
      "Your vaccine card, if it's handy",
      "Recent tests, if you had any done"
    ],
    "bringNote": "No insurance required. We treat patients without insurance.",
    "locationHeading": "Location",
    "locationCta": "Get directions",
    "callCta": "Call now",
    "finalCta": "We'll see you today on Lawndale St",
    "finalCtaText": "Open until 9 PM. You arrive, register and a team that speaks your language takes care of you.",
    "breadcrumbs": [
      {
        "name": "Home",
        "path": ""
      },
      {
        "name": "Walk-in / No Appointment",
        "path": "/walk-in"
      }
    ],
    "faqHeading": "What people ask us most",
    "faqs": [
      {
        "question": "Is an appointment needed?",
        "answer": "No. At Lawndale we see patients as they arrive, every day from 9 AM to 9 PM."
      },
      {
        "question": "Do you accept patients without insurance?",
        "answer": "Yes. We treat all patients; no insurance needed. We offer affordable self-pay pricing for uninsured patients."
      },
      {
        "question": "Are you open on Sunday?",
        "answer": "Yes. Saturday and Sunday we open the same, 9 AM to 9 PM."
      },
      {
        "question": "Do you speak Spanish?",
        "answer": "Yes, the whole staff. If you prefer English, we see you in English too."
      },
      {
        "question": "Do you see children?",
        "answer": "Yes, we see children and adults without an appointment. For specialized pediatric care, call first and we'll confirm whether the medical team is available."
      },
      {
        "question": "Which payment methods do you take?",
        "answer": "We accept cash and credit/debit cards. We do not work with insurance: we offer affordable self-pay pricing."
      },
      {
        "question": "How do I get to the clinic?",
        "answer": `We are located at ${CONTACT_INFO.address}, ${CONTACT_INFO.city} ${CONTACT_INFO.state} ${CONTACT_INFO.zip}. Call ${CONTACT_INFO.phoneFormatted} if you need directions.`
      }
    ]
  }
} as const;

async function metadataBase({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale as "es" | "en"] ?? COPY.es;
  const localePath = locale === "en" ? "/en" : "";
  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical: `${SITE_CONFIG.baseUrl}${localePath}/walk-in`,
      languages: {
        es: "/walk-in",
        en: "/en/walk-in",
        "x-default": "/walk-in",
      },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url: `${SITE_CONFIG.baseUrl}${localePath}/walk-in`,
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function WalkInPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = COPY[locale as "es" | "en"] ?? COPY.es;
  const localePath = locale === "en" ? "/en" : "";
  const breadcrumbs = c.breadcrumbs.map((b) => ({
    name: b.name,
    url: `${SITE_CONFIG.baseUrl}${localePath}${b.path}`,
  }));

  return (
    <>
      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative pt-8 pb-10 sm:pt-28 sm:pb-12 md:pt-32 md:pb-16 bg-linear-to-br from-blue-900 via-blue-primary to-blue-900 text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-yellow-accent text-slate-dark font-bold text-sm md:text-base rounded-full px-4 py-2 mb-5 shadow-md">
                <Clock weight="bold" className="size-4" />
                {c.hoursLabel} — {locale === "en" ? "Open every day" : "Abierta todos los días"}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-5 [text-shadow:0_2px_8px_rgb(0_0_0/45%)]">
                {c.h1}
              </h1>
              <p className="text-lg md:text-xl text-white mb-7 leading-relaxed font-medium [text-shadow:0_1px_4px_rgb(0_0_0/40%)]">
                {c.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-yellow-accent text-slate-dark font-bold text-base md:text-lg rounded-lg px-7 py-3.5 shadow-lg hover:shadow-xl hover:bg-yellow-accent/90 transition-all"
                >
                  <Phone weight="bold" className="size-5" />
                  {c.callCta} — {CONTACT_INFO.phoneFormatted}
                </a>
                <Link
                  href={`${localePath}/#location`}
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-primary font-bold text-base md:text-lg rounded-lg px-7 py-3.5 shadow-lg hover:shadow-xl hover:bg-white/95 transition-all"
                >
                  <MapPin weight="bold" className="size-5" />
                  {c.locationCta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Hours grid */}
        <section className="py-12 md:py-16 bg-cyan-warm">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-3 text-center">
                {c.hoursHeading}
              </h2>
              <p className="text-center text-muted-foreground mb-8">{c.hoursNote}</p>
              <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
                {c.hoursDays.map((day) => (
                  <div
                    key={day}
                    className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm"
                  >
                    <div className="text-sm font-semibold text-slate-dark mb-1">{day}</div>
                    <div className="text-xs text-blue-primary font-medium">{c.hoursLabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-3 text-center">
                {c.servicesHeading}
              </h2>
              <p className="text-center text-muted-foreground mb-8">{c.servicesIntro}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {c.services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`${localePath}/services/${s.slug}`}
                    className="group flex items-center justify-between gap-3 p-4 bg-cyan-warm border border-cyan-200 rounded-xl hover:border-blue-primary hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle weight="fill" className="size-5 text-blue-primary shrink-0" />
                      <span className="font-medium text-slate-dark group-hover:text-blue-primary">
                        {s.name}
                      </span>
                    </div>
                    <ArrowRight weight="bold" className="size-4 text-blue-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center mt-6 italic">
                {c.servicesNote}
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-12 md:py-16 bg-cyan-warm">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-8 text-center">
                {c.howHeading}
              </h2>
              <ol className="space-y-4">
                {c.howSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
                  >
                    <span className="shrink-0 size-9 rounded-full bg-blue-dark text-white font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="text-slate-dark pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* What to bring */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8 justify-center">
                <IdentificationCard weight="duotone" className="size-8 text-blue-primary" />
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark">
                  {c.bringHeading}
                </h2>
              </div>
              <ul className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
                {c.bringItems.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 p-4 bg-cyan-warm rounded-lg"
                  >
                    <CheckCircle weight="fill" className="size-5 text-blue-primary shrink-0 mt-0.5" />
                    <span className="text-slate-dark">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-center text-blue-primary font-semibold mt-6">
                {c.bringNote}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-16 bg-cyan-warm">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center gap-3 mb-8 justify-center">
                <Question weight="duotone" className="size-8 text-blue-primary" />
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark text-center">
                  {c.faqHeading}
                </h2>
              </div>
              <div className="space-y-3">
                {c.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <summary className="flex items-center justify-between gap-4 cursor-pointer p-5 font-semibold text-slate-dark hover:bg-cyan-warm/50 list-none [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ArrowRight
                        weight="bold"
                        className="size-4 text-blue-primary transition-transform group-open:rotate-90 shrink-0"
                      />
                    </summary>
                    <div className="px-5 pb-5 pt-0 text-slate-dark/90 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-14 md:py-20 bg-linear-to-br from-red-accent to-red-700 text-white">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <FirstAidKit weight="duotone" className="size-12 mx-auto mb-4 text-yellow-accent" />
            <h2 className="text-2xl md:text-4xl font-heading font-bold mb-4">
              {c.finalCta}
            </h2>
            <p className="text-lg text-white/95 mb-7">{c.finalCtaText}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-yellow-accent text-slate-dark font-bold rounded-lg px-7 py-3.5 shadow-md hover:shadow-lg transition-all text-lg"
              >
                <Phone weight="bold" className="size-5" />
                {CONTACT_INFO.phoneFormatted}
              </a>
              <Link
                href={`${localePath}/#location`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur border-2 border-white/40 text-white font-semibold rounded-lg px-7 py-3.5 hover:bg-white/20 transition-all"
              >
                <MapPin weight="bold" className="size-5" />
                {CONTACT_INFO.address}, {CONTACT_INFO.city}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <JsonLdBreadcrumb items={breadcrumbs} />
      <JsonLdFAQ questions={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
    </>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale } = await props.params;
  return metaUnica(await metadataBase(props), "pagina", locale, "walk-in");
}
