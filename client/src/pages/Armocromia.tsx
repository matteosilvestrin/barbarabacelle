import { useRef, useState } from "react";
import {
  CalendarCheck, ChevronRight, Check, Ear, FileText, MapPin, Palette, ScanFace, Shirt, Sparkles, Video,
  type LucideIcon,
} from "lucide-react";
import { Reveal, Eyebrow } from "@/components/site";
import { Seo, JsonLd } from "@/components/Seo";
import { ContactSection, type ContactPrefill } from "@/components/ContactSection";
import { JoyasSection } from "@/components/JoyasSection";
import { armocromiaSchema } from "@/lib/schema";
import { useI18n } from "@/i18n";
import { PALETTES, SEASONS, type Season } from "@shared/shop";

// Pagina dedicata all'armocromia. Design: barbarabacelle.pen, frame "Armocromía - análisis de color";
// la sezione metodo viene dal frame "Mi método · Variante timeline" (la galleria sotto la timeline è stata tolta).
// Testi in t.armocromia (es.ts / it.ts).

type Modalidad = "presencial" | "online";
type Reservar = (kind: Modalidad | "general") => void;

/** Foto generica (grigio + logo) dove il design ha ancora un segnaposto. */
const PLACEHOLDER = "/foto-proximamente-barbara-bacelle.jpg";

const SEASON_PHOTOS: Record<Season, string> = {
  primavera: "/armocromia-estacion-primavera-paleta-de-color.jpg",
  verano: "/armocromia-estacion-verano-paleta-de-color.jpg",
  otono: "/armocromia-estacion-otono-paleta-de-color.jpg",
  invierno: "/armocromia-estacion-invierno-paleta-de-color.jpg",
};

// Un'icona per passo, nell'ordine di t.armocromia.metodo.steps: se si aggiunge o si riordina un passo,
// aggiornare anche questo elenco (un passo senza icona usa Sparkles invece di rompere il rendering).
const STEP_ICONS: LucideIcon[] = [CalendarCheck, Ear, ScanFace, Palette, Sparkles, Shirt, FileText];

// Servizi aggiuntivi: id = ancora del blocco nella pagina Servicios; foto già usate per quei servizi.
// Titoli, durate e testi brevi sono in t.armocromia.adicionales di proposito (versione del design,
// es. "Análisis de la Silueta (Body Shape)"); gli alt delle foto restano quelli delle card in home.
const ADICIONALES = [
  { id: "analisis-del-rostro", img: "/analisis-del-rostro-visagismo-maquillaje.jpg" },
  { id: "analisis-de-la-silueta", img: "/analisis-de-la-silueta-body-shape.jpg" },
  { id: "estilo-personal", img: "/estilo-personal-coaching-de-imagen.jpg" },
  { id: "terapia-de-armario", img: "/terapia-de-armario-organizacion.jpg" },
] as const;

const H2 = "text-4xl md:text-5xl font-semibold leading-[1.08]";
const LEAD = "mt-6 text-teal-dark/80 md:text-lg leading-8";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2";

/** Linea a puntini del design (tratteggio 3/5 in teal). */
function DottedLine({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-[3px] bg-[radial-gradient(circle,var(--color-teal)_1.4px,transparent_1.6px)] bg-[length:8px_3px] bg-repeat-x ${className}`}
    />
  );
}

/** Asse verticale a puntini della timeline. */
function DottedAxis({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-[3px] bg-[radial-gradient(circle,var(--color-teal)_1.4px,transparent_1.6px)] bg-[length:3px_8px] bg-repeat-y ${className}`}
    />
  );
}

/** Link "Reserva…" verso #contacto: senza JavaScript resta un'ancora normale. */
function ReservaLink({ kind, reservar, className, children }: { kind: Modalidad | "general"; reservar: Reservar; className: string; children: React.ReactNode }) {
  return (
    <a
      href="#contacto"
      className={className}
      onClick={(e) => {
        // Ctrl/Cmd/Shift-clic e clic centrale restano quelli del browser (nuova scheda o finestra).
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        reservar(kind);
      }}
    >
      {children}
    </a>
  );
}

/* ---------- Hero ---------- */
function Hero({ reservar }: { reservar: Reservar }) {
  const c = useI18n().t.armocromia.hero;
  return (
    <section className="relative">
      <div className="grid lg:grid-cols-2 items-stretch">
        <div className="container-brand flex items-center py-16 md:py-24 lg:py-32 order-2 lg:order-1">
          <div className="max-w-xl">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02]">{c.title}</h1>
            <p className="mt-6 font-script text-4xl md:text-5xl text-teal">{c.script}</p>
            <p className="mt-8 text-teal-dark/80 md:text-lg leading-8">{c.text}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
              <ReservaLink kind="general" reservar={reservar} className="btn-primary">{c.cta}</ReservaLink>
              <span className="font-semibold text-teal-dark">{c.price}</span>
            </div>
          </div>
        </div>
        <div className="relative order-1 lg:order-2 bg-stone-light">
          <img src={PLACEHOLDER} alt={c.imgAlt} className="h-72 w-full object-cover sm:h-96 lg:h-full" />
        </div>
      </div>
    </section>
  );
}

/* ---------- ¿Qué es? ---------- */
function QueEs() {
  const c = useI18n().t.armocromia.queEs;
  return (
    <section className="py-20 md:py-24 lg:py-32">
      <div className="container-brand">
        <Reveal className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={H2}>{c.title}</h2>
          <p className={LEAD}>{c.text}</p>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="border-t-2 border-teal pt-5">
                <h3 className="text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm text-teal-dark/80 leading-7">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Estaciones: carosello a tab ---------- */
// Tab WAI-ARIA (frecce, Home, End) + pallini + swipe. Tutte le schede sono nell'HTML prerenderizzato:
// quelle non attive sono nascoste con `hidden`, così i testi delle 4 stagioni restano indicizzabili.
function Estaciones() {
  const c = useI18n().t.armocromia.estaciones;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const go = (i: number, focus = false) => {
    const next = (i + SEASONS.length) % SEASONS.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: SEASONS.length - 1 };
    if (e.key in keys) { e.preventDefault(); go(keys[e.key], true); }
  };

  return (
    <section className="py-20 md:py-24 bg-stone-lightest">
      <div className="container-brand">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={H2}>{c.title}</h2>
          <p className={LEAD}>{c.text}</p>
        </Reveal>

        <div role="tablist" aria-label={c.tabsLabel} className="mt-10 flex flex-wrap justify-center gap-3" onKeyDown={onKeyDown}>
          {SEASONS.map((s, i) => (
            <button
              key={s}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`estacion-tab-${s}`}
              aria-controls={`estacion-${s}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => go(i)}
              className={`rounded-full px-6 py-3 text-sm font-medium transition-colors ${FOCUS} ${
                i === active ? "bg-teal text-white" : "bg-white text-teal-dark hover:bg-teal-lightest"
              }`}
            >
              {c.seasons[s].name}
            </button>
          ))}
        </div>

        <div
          className="mx-auto mt-10 max-w-[1040px]"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
          }}
        >
          {SEASONS.map((s, i) => {
            const season = c.seasons[s];
            return (
              <div
                key={s}
                id={`estacion-${s}`}
                role="tabpanel"
                aria-labelledby={`estacion-tab-${s}`}
                hidden={i !== active}
                // Anche la classe nasconde la scheda: `hidden` da solo perderebbe contro `md:grid`.
                className={`overflow-hidden rounded-3xl bg-white ${i === active ? "md:grid md:grid-cols-[400px_1fr]" : "hidden"}`}
              >
                <img
                  src={SEASON_PHOTOS[s]}
                  alt={c.photoAlt(season.name)}
                  width={768}
                  height={1376}
                  loading={i === 0 ? undefined : "lazy"}
                  decoding="async"
                  className="h-80 w-full object-cover object-[50%_30%] md:h-[460px]"
                />
                <div className="flex flex-col justify-center gap-7 p-8 md:p-12">
                  <div>
                    <h3 className="text-4xl font-semibold">{season.name}</h3>
                    <p className="mt-3 text-teal-dark/80 leading-7">{season.claim}</p>
                  </div>
                  <ul className="space-y-5">
                    {season.subgroups.map((g) => (
                      <li key={g.name} className="flex items-center justify-between gap-6">
                        <p>
                          <span className="block font-serif text-2xl font-semibold text-teal-dark leading-tight">{g.name}</span>
                          <span className="text-sm text-teal-dark/70">{g.gloss}</span>
                        </p>
                        <ul className="flex shrink-0 gap-1.5" aria-label={c.swatchesLabel(season.name)}>
                          {/* Campioni indicativi: i primi 5 colori della palette dello shop, uguali per i tre
                              sottogruppi (come nel design), finché Barbara non manda le palette reali. */}
                          {PALETTES[s].slice(0, 5).map((color) => (
                            <li key={color} className="size-4 rounded-full shadow-[inset_0_0_0_1px_rgb(2_99_109_/_0.15)]" style={{ background: color }} />
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center gap-3">
          {SEASONS.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => go(i)}
              aria-label={c.dotLabel(c.seasons[s].name)}
              aria-current={i === active ? "true" : undefined}
              className={`size-2.5 rounded-full transition-colors ${FOCUS} ${i === active ? "bg-teal" : "bg-stone hover:bg-teal-light"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Mi método: switch + timeline ---------- */
// Lo switch cambia cabecera, prezzo, CTA e descrizioni dei passi; i 7 passi restano gli stessi.
// Le due modalità sono entrambe nell'HTML (quella non scelta è `hidden`).
function Metodo({ reservar }: { reservar: Reservar }) {
  const c = useI18n().t.armocromia.metodo;
  const [modo, setModo] = useState<Modalidad>("presencial");
  const modos: { id: Modalidad; Icon: LucideIcon }[] = [
    { id: "presencial", Icon: MapPin },
    { id: "online", Icon: Video },
  ];
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  // Tastiera del radiogroup (WAI-ARIA): le frecce cambiano modalità e spostano il focus.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (modos.findIndex((m) => m.id === modo) + step + modos.length) % modos.length;
    setModo(modos[next].id);
    radios.current[next]?.focus();
  };

  return (
    <section id="metodo" className="py-20 md:py-24 lg:py-32 scroll-mt-20">
      <div className="container-brand">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05]">{c.title}</h2>
          <p className={`${LEAD} mx-auto max-w-2xl`}>{c.text}</p>
          <div className="mx-auto mt-8 max-w-md">
            <DottedLine />
            <p className="py-3 text-sm font-semibold text-teal">{c.credential}</p>
            <DottedLine />
          </div>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <div role="radiogroup" aria-label={c.switchLabel} onKeyDown={onKeyDown} className="inline-flex gap-1 rounded-full border border-stone-light bg-stone-lightest p-1.5">
            {modos.map(({ id, Icon }, i) => {
              const on = modo === id;
              const m = c.modalidades[id];
              return (
                <button
                  key={id}
                  type="button"
                  ref={(el) => { radios.current[i] = el; }}
                  role="radio"
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setModo(id)}
                  className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-3 text-sm sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base transition-colors ${FOCUS} ${
                    on ? "bg-teal text-white" : "text-teal-dark hover:bg-white"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="font-semibold">{m.switch}</span>
                  <span className={on ? "text-teal-lightest" : "text-teal-dark/70"}>{m.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        {modos.map(({ id }) => {
          const m = c.modalidades[id];
          return (
            <div key={id} hidden={modo !== id} className="mt-14">
              <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
                <div className="max-w-2xl">
                  <Eyebrow>{m.eyebrow}</Eyebrow>
                  <h3 className="text-4xl md:text-5xl font-semibold leading-[1.05]">{m.title}</h3>
                  <p className="mt-4 max-w-xl text-teal-dark/80 leading-7">{m.text}</p>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-1.5 md:items-end md:text-right">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-teal-dark">{m.priceLabel}</p>
                  <p className="font-serif text-7xl md:text-8xl font-medium leading-none text-teal">{m.price}</p>
                  <p className="text-sm text-teal-dark/80">{m.priceNote}</p>
                  <ReservaLink kind={id} reservar={reservar} className="btn-primary mt-3">{m.cta}</ReservaLink>
                </div>
              </div>
              <DottedLine className="mt-8" />

              <ol className="mt-6">
                {c.steps.map((step, i) => {
                  const Icon = STEP_ICONS[i] ?? Sparkles;
                  const right = i % 2 === 1;
                  return (
                    <li key={step.title} className="relative grid grid-cols-[56px_1fr] gap-x-5 md:grid-cols-[1fr_96px_1fr] md:gap-x-0">
                      {/* Asse: "PASO", numero e linea a puntini. */}
                      <div className="row-span-2 flex flex-col items-center gap-1 md:col-start-2 md:row-start-1">
                        <DottedAxis className="h-6 md:h-9" />
                        <span className="text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.18em] text-teal-dark">{c.step}</span>
                        <span className="font-serif text-5xl md:text-7xl font-medium leading-none text-teal">{String(i + 1).padStart(2, "0")}</span>
                        <DottedAxis className="flex-1 min-h-6" />
                      </div>
                      {/* Testo: a sinistra nei passi dispari, a destra (allineato a destra) nei pari. */}
                      <div className={`pb-10 pt-6 md:pb-14 md:pt-10 md:row-start-1 ${right ? "md:col-start-3 md:text-right" : "md:col-start-1"}`}>
                        <h4 className="text-3xl md:text-[44px] font-semibold leading-[1.05]">{step.title}</h4>
                        <p className={`mt-3.5 max-w-[420px] text-teal-dark/80 leading-7 ${right ? "md:ml-auto" : ""}`}>{step[id]}</p>
                        <DottedLine className="mt-6" />
                      </div>
                      {/* Illustrazione: dall'altro lato dell'asse (solo da md). */}
                      <div className={`hidden items-center justify-center py-6 md:flex md:row-start-1 ${right ? "md:col-start-1" : "md:col-start-3"}`}>
                        <span className="inline-flex size-44 items-center justify-center rounded-full bg-teal-lightest text-teal-dark">
                          <Icon size={80} strokeWidth={1.25} aria-hidden="true" />
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <div className="flex justify-start md:justify-center pl-[22px] md:pl-0" aria-hidden="true">
                <span className="size-3 rounded-full bg-teal" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Sesiones ---------- */
function Sesiones({ reservar }: { reservar: Reservar }) {
  const c = useI18n().t.armocromia.sesiones;
  const rows = ["duracion", "analisis", "paleta", "informe"] as const;
  return (
    <section className="py-20 md:py-24 lg:py-32 bg-stone-lightest">
      <div className="container-brand">
        <Reveal className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={H2}>{c.title}</h2>
          <p className={LEAD}>{c.text}</p>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {(["presencial", "online"] as const).map((id, i) => {
            const card = c.cards[id];
            return (
              <Reveal key={id} delay={i * 100} className="h-full">
                <article className="flex h-full flex-col rounded-2xl bg-white p-6 md:p-10">
                  <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-teal-dark/80">{card.modalidad}</h3>
                  <p className="mt-6 flex items-baseline gap-3">
                    <span className="font-serif text-6xl font-medium leading-none text-teal-dark">{card.price}</span>
                    <span className="text-sm text-teal-dark/80">{card.duration}</span>
                  </p>
                  <dl className="mt-6 flex-1 border-b border-stone-light">
                    {rows.map((r) => (
                      <div key={r} className="grid grid-cols-[104px_1fr] gap-4 border-t border-stone-light py-3.5">
                        <dt className="pt-0.5 text-[13px] font-semibold tracking-[0.08em] text-teal-dark/80">{c.labels[r]}</dt>
                        <dd className="text-teal-dark leading-6">{card[r]}</dd>
                      </div>
                    ))}
                  </dl>
                  <ReservaLink kind={id} reservar={reservar} className="btn-primary mt-8 w-full">{card.cta}</ReservaLink>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonios ---------- */
function Testimonios() {
  const c = useI18n().t.armocromia.testimonios;
  return (
    <section className="py-20 md:py-24 lg:py-32">
      <div className="container-brand">
        <Reveal className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={H2}>{c.title}</h2>
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:items-start">
          {c.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 100}>
              <figure className="rounded-2xl bg-stone-lightest p-6 md:p-8 flex flex-col">
                <blockquote className="text-teal-dark/90 leading-8">“{item.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal-lightest text-teal-dark">
                    <Check size={16} aria-hidden="true" />
                  </span>
                  <span className="font-medium text-teal-dark">{item.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
// <details> nativo: risposte nell'HTML statico, apertura senza JavaScript. La prima è aperta come nel design.
function Faq() {
  const c = useI18n().t.armocromia.faq;
  return (
    <section className="py-20 md:py-24 lg:py-32 bg-stone-lightest">
      <div className="container-brand">
        <div className="mx-auto max-w-[880px]">
          <Reveal>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className={H2}>{c.title}</h2>
          </Reveal>
          <div className="mt-12 border-b border-stone-light">
            {c.items.map((item, i) => (
              <details key={item.q} open={i === 0} className="group border-t border-stone-light">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-semibold text-lg text-teal-dark [&::-webkit-details-marker]:hidden ${FOCUS}`}>
                  <h3 className="font-sans text-lg font-semibold">{item.q}</h3>
                  <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-teal transition-transform group-open:rotate-90" />
                </summary>
                <p className="-mt-2 pb-6 pr-10 text-[15px] text-teal-dark/80 leading-7">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Servicios adicionales ---------- */
function Adicionales() {
  const { t, href } = useI18n();
  const c = t.armocromia.adicionales;
  return (
    <section className="py-20 md:py-24 lg:py-32">
      <div className="container-brand">
        <Reveal className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={H2}>{c.title}</h2>
          <p className={LEAD}>{c.text}</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADICIONALES.map((s, i) => {
            const card = c.items[s.id];
            return (
              <Reveal key={s.id} delay={(i % 4) * 80} className="h-full">
                <article className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-stone-light bg-white">
                  <a href={href("servicios", s.id)} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                    <img
                      src={s.img} alt={t.home.servicios.cards[s.id].alt} loading="lazy" decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
                    />
                  </a>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="text-[26px] font-semibold leading-[1.15]">{card.title}</h3>
                    <p className="mt-2 text-[13px] font-semibold tracking-[0.12em] text-teal">{card.duracion}</p>
                    <p className="mt-3 flex-1 text-sm text-teal-dark/80 leading-7">{card.text}</p>
                    <a
                      href={href("servicios", s.id)}
                      aria-label={c.moreAria(card.title)}
                      className={`group mt-5 inline-flex items-center gap-2 self-start rounded-sm font-semibold text-teal transition-colors hover:text-teal-dark ${FOCUS}`}
                    >
                      {c.more}
                      <ChevronRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <a href={href("servicios", "tu-mejor-version")} className={`group inline-flex items-center gap-2 rounded-sm font-semibold text-teal transition-colors hover:text-teal-dark ${FOCUS}`}>
            {c.pack}
            <ChevronRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA finale ---------- */
function Cta({ reservar }: { reservar: Reservar }) {
  const c = useI18n().t.armocromia.cta;
  return (
    <section className="bg-teal-lightest">
      <div className="container-brand py-20 md:py-24 text-center max-w-3xl mx-auto">
        <Reveal>
          <h2 className={H2}>{c.title}</h2>
          <p className={LEAD}>{c.text}</p>
          <div className="mt-10">
            <ReservaLink kind="general" reservar={reservar} className="btn-primary">{c.button}</ReservaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Armocromia() {
  const { lang, t } = useI18n();
  const c = t.armocromia;
  const [prefill, setPrefill] = useState<ContactPrefill>();

  // "Reserva…": scrive la modalità nel messaggio del form e porta al form.
  const reservar: Reservar = (kind) => {
    setPrefill((p) => ({ text: c.reserva[kind], n: (p?.n ?? 0) + 1 }));
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <Seo title={c.seo.title} description={c.seo.description} page="armocromia" image="/armocromia-analisis-de-color-alicante.jpg" />
      <JsonLd data={armocromiaSchema(lang, t)} />
      <Hero reservar={reservar} />
      <QueEs />
      <Estaciones />
      <Metodo reservar={reservar} />
      <Sesiones reservar={reservar} />
      <Testimonios />
      <Faq />
      <Adicionales />
      <JoyasSection eyebrow={c.joyas.eyebrow} title={c.joyas.title} text={c.joyas.text} bgClassName="bg-stone-lightest" />
      <Cta reservar={reservar} />
      <ContactSection prefill={prefill} />
    </main>
  );
}
