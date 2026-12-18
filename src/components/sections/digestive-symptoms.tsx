import { getTranslations } from "next-intl/server";
import { ArrowRight, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

// Franja para el tráfico del anuncio de Meta «Gastritis», que aterriza en la
// home (2026-12-17). Repite los síntomas del anuncio para que quien llega lo
// encuentre nada más bajar del hero. La web se adapta al anuncio, no al revés.
// Sin botones de llamar ni WhatsApp: ya están siempre en la barra inferior.
export async function DigestiveSymptoms() {
  const t = await getTranslations("digestive");

  return (
    <section
      id="sintomas-digestivos"
      className="scroll-mt-24 bg-cyan-bg border-b border-slate-light py-10 md:py-14"
      aria-labelledby="digestive-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-red-accent/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-red-accent">
            <Stethoscope className="size-4" aria-hidden="true" />
            {t("eyebrow")}
          </span>
          <h2
            id="digestive-heading"
            className="mt-4 text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-slate-dark text-balance"
          >
            {t("title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base md:text-lg text-slate-primary leading-relaxed">
            {t("text")}
          </p>

          <div className="mt-7 flex justify-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2 border-blue-primary text-blue-primary hover:bg-blue-primary hover:text-white rounded-full px-8"
            >
              <Link href="/services/examen-heces">
                {t("ctaMore")}
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
