import { getTranslations } from "next-intl/server";

// Bloque de definición de la entidad: un solo párrafo de hechos verificables
// (qué es, dónde, horario, condiciones, idiomas, servicios) que los motores de
// búsqueda y las IAs pueden citar tal cual. Sin lenguaje publicitario.
//
// En móvil el párrafo ocupaba una pantalla entera justo tras el hero: se
// muestra recortado con «Leer más». El texto va siempre completo en el HTML;
// el recorte es solo CSS (checkbox + peer), sin JavaScript.
export async function AboutClinic() {
  const t = await getTranslations("about");
  const tc = await getTranslations("common");
  const toggle =
    "mt-1 min-h-11 cursor-pointer items-center text-sm font-semibold text-blue-dark underline decoration-2 underline-offset-4 md:hidden";

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-cyan-warm border-y border-slate-light"
    >
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="mx-auto max-w-3xl">
          <h2
            id="about-heading"
            className="text-xs font-bold uppercase tracking-widest text-blue-dark mb-3"
          >
            {t("heading")}
          </h2>
          <input
            type="checkbox"
            id="about-expand"
            aria-labelledby="about-expand-more"
            className="peer sr-only"
          />
          <p className="line-clamp-6 text-base leading-relaxed text-slate-primary peer-checked:line-clamp-none md:line-clamp-none md:text-lg">
            {t("body")}
          </p>
          <label
            id="about-expand-more"
            htmlFor="about-expand"
            className={`${toggle} inline-flex rounded peer-checked:hidden peer-focus-visible:ring-2 peer-focus-visible:ring-blue-primary`}
          >
            {tc("readMore")}
          </label>
          <label
            htmlFor="about-expand"
            aria-hidden="true"
            className={`${toggle} hidden rounded peer-checked:inline-flex peer-focus-visible:ring-2 peer-focus-visible:ring-blue-primary`}
          >
            {tc("showLess")}
          </label>
        </div>
      </div>
    </section>
  );
}
