import { useEffect, useState } from "react";
import { Check, Play } from "lucide-react";
import { toast } from "sonner";
import { SEASONS } from "@shared/shop";
import { Reveal, Eyebrow } from "@/components/site";
import { Seo, JsonLd } from "@/components/Seo";
import { CartButton, FichaStage, ProductCard } from "@/components/shop";
import { shopSchema } from "@/lib/schema";
import { CATALOG, cartActions, openCart } from "@/lib/shop";
import { useI18n } from "@/i18n";

// Pagina Shop (/shop-armocromia), divisa in sezioni: oggi i gioielli di armocromia
// (#joyas, una sottosezione per stagione). Design: barbarabacelle.pen, pagina "Shop".
// Prodotti e prezzi da Stripe al build (lib/shop.ts); la cesta è nel browser e il
// pagamento passa da Stripe Checkout (server/shop.ts).

const ANCHOR_OFFSET = "scroll-mt-8 sm:scroll-mt-[136px]";
const SECTION_TITLE = "text-4xl md:text-5xl font-semibold leading-[1.08]";
const BODY = "text-teal-dark/80 md:text-lg leading-8";

// Gioielli (con metadata) e prodotti senza metadata, mostrati in fondo alla pagina.
const JOYAS = CATALOG.filter((p) => p.categoria);
const OTROS = CATALOG.filter((p) => !p.categoria);

// Test di colore: Google Form di Barbara, aperto in una nuova scheda.
const QUIZ_URL = "https://forms.gle/44AB9X5FELEpv1gM7";
const QUIZ_LINK = { href: QUIZ_URL, target: "_blank", rel: "noopener noreferrer" } as const;

// Video di presentazione delle joyas (YouTube, 16:9). Finché non si preme play si vede solo
// l'anteprima ospitata sul sito: l'iframe di youtube-nocookie.com (e quindi ogni dato a YouTube)
// si carica solo al click. Dichiarato nelle politiche di cookie e privacy (ES e IT).
const VIDEO_ID = "bzedqyDNTts";
const VIDEO_POSTER = "/video-joyas-armocromia-barbara-bacelle.jpg";

function VideoJoyas() {
  const { lang, t, href } = useI18n();
  const c = t.shop.historia.video;
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-teal-dark">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&hl=${lang}`}
            title={c.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label={c.play}>
            <img src={VIDEO_POSTER} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            <span className="absolute inset-0 bg-teal-dark/15 transition-colors group-hover:bg-teal-dark/5" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-teal shadow-lg transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" aria-hidden="true">
              <Play size={30} strokeWidth={1.75} className="ml-1 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[0.8125rem] leading-6 text-teal-dark/70">
        {c.note}{" "}
        <a href={href("cookies")} className="underline underline-offset-2 hover:text-teal-dark">{c.noteLink}</a>
      </figcaption>
    </figure>
  );
}

function Hero() {
  const { t } = useI18n();
  const c = t.shop.hero;
  return (
    <section className="relative">
      {/* Desktop: alta 640px (design), la foto si adatta all'altezza invece di imporla. */}
      <div className="grid lg:grid-cols-2 items-stretch lg:min-h-[640px]">
        <div className="container-brand flex items-center py-16 md:py-24 lg:py-[72px] order-2 lg:order-1">
          <div className="max-w-xl">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02]">
              {c.title}{" "}
              <span className="block font-script text-teal font-medium">{c.script}</span>
            </h1>
            <p className={`mt-8 ${BODY}`}>{c.text}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#joyas" className="btn-primary">{c.cta}</a>
              <a {...QUIZ_LINK} className="btn-secondary">{c.quiz}</a>
            </div>
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          <img src="/joyas-armocromia-espacio-de-estilo.jpg" alt={c.imgAlt} className="h-72 w-full object-cover sm:h-96 lg:absolute lg:inset-0 lg:h-full" />
        </div>
      </div>
    </section>
  );
}

function Historia() {
  const { t } = useI18n();
  const c = t.shop.historia;
  return (
    <section className="py-20 md:py-24 lg:py-32 bg-stone-lightest">
      <div className="container-brand grid gap-10 lg:gap-16 lg:grid-cols-2 items-center">
        <Reveal>
          <VideoJoyas />
        </Reveal>
        <Reveal delay={100}>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
          <div className="mt-6 space-y-5">
            {c.paragraphs.map((p) => <p key={p} className={BODY}>{p}</p>)}
          </div>
          <p className="mt-6 font-script text-4xl text-teal">{c.firma}</p>
        </Reveal>
      </div>
    </section>
  );
}

function Ficha() {
  const { t } = useI18n();
  const c = t.shop.ficha;
  return (
    <section className="py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="container-brand grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
          <p className={`mt-6 ${BODY}`}>{c.text}</p>
          <ul className="mt-8 space-y-4">
            {c.items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-teal-dark">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-lightest text-teal" aria-hidden="true">
                  <Check size={16} strokeWidth={2} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <FichaStage />
        </Reveal>
      </div>
    </section>
  );
}

function Catalogo() {
  const { t } = useI18n();
  const c = t.shop.catalogo;
  return (
    <section id="joyas" className={`py-20 md:py-24 lg:py-32 bg-stone-lightest ${ANCHOR_OFFSET}`}>
      <div className="container-brand">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-3xl">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className={SECTION_TITLE}>{c.title}</h2>
            <p className={`mt-6 ${BODY}`}>{c.text}</p>
          </Reveal>
          <div className="shrink-0">
            <CartButton />
          </div>
        </div>

        {JOYAS.length === 0 ? (
          <p className={`mt-12 ${BODY}`}>{c.empty}</p>
        ) : (
          <div className="mt-12 space-y-16 lg:space-y-[72px]">
            {SEASONS.map((season) => {
              const products = JOYAS.filter((p) => p.estacion === season);
              if (!products.length) return null;
              const s = t.shop.seasons[season];
              return (
                <section key={season} id={season} aria-labelledby={`${season}-title`} className={ANCHOR_OFFSET}>
                  <div className="border-b border-stone pb-5">
                    <div className="max-w-2xl">
                      <h3 id={`${season}-title`} className="text-4xl font-semibold">{s.title}</h3>
                      <p className="mt-2 text-teal-dark/80 leading-7">{s.text}</p>
                    </div>
                  </div>
                  <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Ingresso sfalsato per colonna, come le card servizi in home. */}
                    {products.map((p, i) => (
                      <Reveal key={p.id} delay={(i % 3) * 80}>
                        <ProductCard product={p} />
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function TuEstacion() {
  const { t, href } = useI18n();
  const c = t.shop.tuEstacion;
  return (
    <section className="bg-teal-lightest">
      <div className="container-brand py-20 md:py-24 text-center max-w-3xl mx-auto">
        <Reveal>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
          <p className={`mt-6 ${BODY}`}>{c.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a {...QUIZ_LINK} className="btn-primary">{c.quiz}</a>
            <a href={href("servicios", "armocromia")} className="btn-secondary">{c.armocromia}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Prodotti in Stripe senza metadata: una lista di card prima del footer.
function Otros() {
  const { t } = useI18n();
  const c = t.shop.otros;
  if (!OTROS.length) return null;
  return (
    <section id="otros-productos" aria-labelledby="otros-productos-title" className={`py-20 md:py-24 lg:py-32 bg-stone-lightest ${ANCHOR_OFFSET}`}>
      <div className="container-brand">
        <Reveal className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="otros-productos-title" className={SECTION_TITLE}>{c.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {OTROS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 80}>
              <ProductCard product={p} heading="h3" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Shop() {
  const { lang, t } = useI18n();

  // Ritorno da Stripe Checkout: ?pedido=ok (pagato, la cesta si svuota) o ?pedido=cancelado.
  useEffect(() => {
    const url = new URL(window.location.href);
    const pedido = url.searchParams.get("pedido");
    if (!pedido) return;
    if (pedido === "ok") {
      cartActions.clear();
      toast.success(t.shop.order.success, { duration: 10000 });
    } else if (pedido === "cancelado") {
      toast(t.shop.order.cancelled);
      openCart();
    }
    url.searchParams.delete("pedido");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }, [t]);

  return (
    <main>
      <Seo title={t.shop.seo.title} description={t.shop.seo.description} page="shop" image="/joyas-armocromia-espacio-de-estilo.jpg" />
      {JOYAS.length > 0 && <JsonLd data={shopSchema(lang, t, JOYAS)} />}
      <Hero />
      <Historia />
      <Ficha />
      <Catalogo />
      <TuEstacion />
      <Otros />
    </main>
  );
}
