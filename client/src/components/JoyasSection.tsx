import { ChevronRight } from "lucide-react";
import { Reveal, Eyebrow } from "@/components/site";
import { Swatches } from "@/components/shop";
import { CATALOG } from "@/lib/shop";
import { useI18n } from "@/i18n";

// Collari dal catalogo Stripe (uno per stagione, già in ordine di stagione): link alla loro
// card nello shop (ancora = slug). Senza collari nel catalogo la sezione non compare.
// Design: barbarabacelle.pen, Home Desktop › "Joyas" e Armocromía › "Joyas de tu estación".
// Niente prezzo (scelta del titolare).
const COLLARES = CATALOG.filter((p) => p.categoria && p.sezione === "collar" && p.estacion);

/**
 * Sezione dei collari: testata (eyebrow, titolo, testo) diversa per pagina; card, "Ver collar" e
 * "Ver todas las joyas" uguali ovunque (testi da t.home.joyas). `bgClassName` = classe di sfondo.
 */
export function JoyasSection({ eyebrow, title, text, bgClassName }: { eyebrow: string; title: string; text: string; bgClassName: string }) {
  const { lang, t, href } = useI18n();
  const c = t.home.joyas;
  if (!COLLARES.length) return null;
  return (
    <section className={`py-20 md:py-24 lg:py-32 ${bgClassName}`}>
      <div className="container-brand">
        <Reveal className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="text-4xl md:text-5xl font-semibold leading-[1.08]">{title}</h2>
          <p className="mt-6 text-teal-dark/80 md:text-lg leading-8">{text}</p>
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLARES.map((p, i) => {
            const name = p.name[lang];
            const season = t.shop.seasons[p.estacion!].name;
            return (
              <li key={p.id}>
                <Reveal delay={(i % 4) * 80} className="h-full">
                  {/* Card intera cliccabile; zoom lento della foto all'hover, come le card servizi. */}
                  <a
                    href={href("shop", p.slug)}
                    className="group/card flex h-full flex-col overflow-hidden rounded-2xl bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
                  >
                    <div className="overflow-hidden">
                      {p.foto && (
                        <img
                          src={p.foto} alt="" loading="lazy" decoding="async"
                          className="aspect-square w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <span className="text-xs font-medium uppercase tracking-[0.17em] text-teal-dark/70">{c.season(season)}</span>
                      <h3 className="text-2xl font-semibold leading-[1.15]">{name}</h3>
                      <Swatches season={p.estacion!} />
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-semibold text-teal transition-colors group-hover/card:text-teal-dark">
                        {c.more}
                        <ChevronRight size={18} aria-hidden="true" className="transition-transform group-hover/card:translate-x-1" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 text-center">
          <a href={href("shop", "joyas")} className="btn-secondary">{c.all}</a>
        </div>
      </div>
    </section>
  );
}
