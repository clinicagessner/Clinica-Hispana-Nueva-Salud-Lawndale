"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Phone, MapPin, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CONTACT_INFO } from "@/lib/constants";
import { usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Accesos rápidos a llamar, WhatsApp y cómo llegar.
 *
 * - Móvil: barra fija abajo, con texto. La pila de tres círculos tapaba texto,
 *   precios y campos del formulario al deslizar; la barra reserva su propio
 *   espacio (el separador del final) y queda en la zona del pulgar.
 * - md+: la pila flotante de siempre, a la derecha.
 *
 * En la home la barra espera a que los botones del hero salgan de pantalla
 * (`data-hero-cta`): mostrar los dos juegos a la vez sería repetir.
 */
export function FloatingButtons() {
  const t = useTranslations("cta");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Se guarda con la ruta: al navegar, el valor de la página anterior deja de contar.
  const [heroCta, setHeroCta] = useState({ path: "", inView: false });
  const heroCtaInView = heroCta.path === pathname && heroCta.inView;

  // WhatsApp usa su número dedicado (exclusivo para chat), nunca el principal:
  // el swap.js de CallRail reescribe el número de llamadas visible en el DOM y
  // no debe tocar este enlace. Por eso tampoco se muestra el número como texto.
  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(tc("whatsappMessage"))}`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const el = document.querySelector("[data-hero-cta]");
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setHeroCta({ path: pathname, inView: entry.isIntersecting }),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  const barVisible = scrolled && !heroCtaInView;
  const barAction =
    "flex h-12 items-center justify-center gap-1 rounded-full text-sm font-bold whitespace-nowrap transition-colors";

  return (
    <>
      {/* Reserva el alto de la barra para que no tape el final del footer */}
      <div
        aria-hidden="true"
        className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-blue-deep md:hidden"
      />

      {/* ---------- Móvil: barra fija ---------- */}
      <nav
        aria-label={t("quickActions")}
        inert={!barVisible}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-blue-light bg-card px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_24px_-14px] shadow-blue-deep/40 transition-transform duration-300 ease-out md:hidden",
          barVisible ? "translate-y-0" : "translate-y-full",
        )}
      >
        {/* Anchos según el texto: a 360 px «Cómo llegar» no cabía en un tercio */}
        <div className="grid grid-cols-[5fr_6fr_7fr] gap-1.5">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className={cn(
              barAction,
              "bg-red-accent text-white active:bg-red-accent-dark",
            )}
          >
            <Phone
              className="size-4 shrink-0"
              weight="fill"
              aria-hidden="true"
            />
            {t("callShort")}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              barAction,
              "bg-whatsapp text-white active:bg-whatsapp-dark",
            )}
          >
            <WhatsappLogo
              className="size-4 shrink-0"
              weight="fill"
              aria-hidden="true"
            />
            {t("whatsappShort")}
          </a>
          <a
            href={CONTACT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              barAction,
              "border-2 border-blue-primary text-blue-primary active:bg-blue-light",
            )}
          >
            <MapPin
              className="size-4 shrink-0"
              weight="fill"
              aria-hidden="true"
            />
            {t("directionsShort")}
          </a>
        </div>
      </nav>

      {/* ---------- md+: pila flotante ---------- */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-40 hidden flex-col gap-3 transition-all duration-300 md:flex",
          scrolled
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none",
        )}
      >
        {/* Location Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={CONTACT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="size-12 rounded-full bg-white text-slate-dark border border-slate-200 shadow-md flex items-center justify-center hover:bg-slate-50 hover:shadow-lg transition-all"
              aria-label="Ver ubicación en Google Maps"
            >
              <MapPin className="size-5" weight="fill" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{t("getDirections")}</p>
          </TooltipContent>
        </Tooltip>

        {/* Phone Button - Primary CTA */}
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="size-14 rounded-full bg-blue-primary text-white shadow-md shadow-blue-primary/30 flex items-center justify-center hover:bg-blue-dark hover:shadow-lg transition-all animate-pulse-float"
              aria-label="Llamar ahora"
            >
              <Phone className="size-6" weight="fill" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{t("callNow")}</p>
          </TooltipContent>
        </Tooltip>

        {/* WhatsApp Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="size-14 rounded-full bg-whatsapp text-white shadow-md shadow-whatsapp/30 flex items-center justify-center hover:bg-whatsapp-dark hover:shadow-lg transition-all"
              aria-label={tc("whatsapp")}
            >
              <WhatsappLogo className="size-6" weight="fill" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>{tc("whatsapp")}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </>
  );
}
