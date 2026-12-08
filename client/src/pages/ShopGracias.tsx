import { useEffect } from "react";
import { Gem, Mail, Truck } from "lucide-react";
import { SEASONS } from "@shared/shop";
import { Reveal, Eyebrow } from "@/components/site";
import { Seo } from "@/components/Seo";
import { YouTubeVideo } from "@/components/YouTubeVideo";
import { cartActions } from "@/lib/shop";
import { useI18n } from "@/i18n";

// Pagina di ringraziamento dopo l'acquisto (/shop-armocromia/gracias, /it/shop-armocromia/grazie):
// ci porta Stripe Checkout a pagamento riuscito (success_url in server/shop.ts, con ?pedido=ok).
// noindex e fuori dalla sitemap (NOINDEX_PAGES in shared/routes.ts).
// Design: barbarabacelle.pen, pagina "Shop", frame "Shop Thanks".

const SECTION_TITLE = "text-4xl md:text-5xl font-semibold leading-[1.08]";
const BODY = "text-teal-dark/80 md:text-lg leading-8";
const STEP_ICONS = [Mail, Gem, Truck];

function Hero() {
  const { t } = useI18n();
  const c = t.shopGracias.hero;
  return (
    <section className="relative">
      <div className="grid lg:grid-cols-2 items-stretch lg:min-h-[600px]">
        <div className="container-brand flex items-center py-16 md:py-24 lg:py-[72px] order-2 lg:order-1">
          <div className="max-w-xl">
            <h1 className="text-5xl md:text-6xl font-semibold leading-[1.02]">
              {c.title}{" "}
              <span className="mt-2 block font-script text-teal font-medium text-[0.87em] leading-none">{c.script}</span>
            </h1>
            <p className={`mt-8 ${BODY}`}>{c.text}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-teal">
              <Mail size={16} aria-hidden="true" />
              {c.spam}
            </p>
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          {/* Foto specchiata (design): i bracciali scendono verso il bordo destro. */}
          <img src="/pulseras-armocromia-cuatro-estaciones.jpg" alt={c.imgAlt} className="h-72 w-full -scale-x-100 object-cover sm:h-96 lg:absolute lg:inset-0 lg:h-full" />
        </div>
      </div>
    </section>
  );
}

function Video() {
  const { t } = useI18n();
  const c = t.shopGracias.video;
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-stone-lightest">
      <div className="container-brand">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
          <p className={`mt-6 ${BODY}`}>{c.text}</p>
        </Reveal>
        <Reveal delay={100} className="mx-auto mt-10 max-w-[960px]">
          <YouTubeVideo id="hiO7B4Gt4sI" poster="/video-gracias-joyas-armocromia-barbara-bacelle.jpg" title={c.videoTitle} play={c.play} />
        </Reveal>
      </div>
    </section>
  );
}

function Pasos() {
  const { t } = useI18n();
  const c = t.shopGracias.pasos;
  return (
    <section className="py-20 md:py-24 lg:py-28">
      <div className="container-brand">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {c.items.map((item, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={item.title}>
                <Reveal delay={i * 80} className="h-full rounded-2xl bg-teal-lightest p-8 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-13 items-center justify-center rounded-full bg-white text-teal" aria-hidden="true">
                      {Icon && <Icon size={22} strokeWidth={1.75} />}
                    </span>
                    <span className="font-serif text-4xl font-semibold text-teal-light" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.75rem] font-semibold">{item.title}</h3>
                  <p className="mt-4 text-teal-dark/80 leading-7">{item.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Paleta() {
  const { t, href } = useI18n();
  const c = t.shopGracias.paleta;
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-stone-lightest">
      <div className="container-brand">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
          <p className={`mt-6 ${BODY}`}>{c.text}</p>
        </Reveal>
        <ul className="mt-12 grid gap-6 grid-cols-2 lg:grid-cols-4">
          {SEASONS.map((season, i) => {
            const name = t.shop.seasons[season].name;
            return (
              <li key={season}>
                <Reveal delay={i * 80}>
                  <a href={href("shop", season)} className="group/card block" aria-label={c.tileAria(name)}>
                    <span className="block overflow-hidden rounded-2xl">
                      <img
                        src={`/conjunto-collar-pulsera-paleta-${season}.jpg`}
                        alt={c.tileAlt(name)}
                        loading="lazy"
                        decoding="async"
                        className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-4 flex items-center justify-between font-serif text-2xl font-semibold text-teal-dark">
                      {name}
                      <span className="text-teal transition-transform group-hover/card:translate-x-1" aria-hidden="true">→</span>
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a href={href("shop")} className="btn-primary">{c.shop}</a>
          <a href={href("servicios", "armocromia")} className="btn-secondary">{c.armocromia}</a>
        </div>
      </div>
    </section>
  );
}

export default function ShopGracias() {
  const { t } = useI18n();

  // Ritorno da Stripe Checkout (?pedido=ok): pagamento riuscito, la cesta si svuota.
  // Il parametro si toglie dall'URL, così un ricaricamento non ripete nulla.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("pedido") !== "ok") return;
    cartActions.clear();
    url.searchParams.delete("pedido");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  }, []);

  return (
    <main>
      <Seo title={t.shopGracias.seo.title} description={t.shopGracias.seo.description} page="shopGracias" image="/pulseras-armocromia-cuatro-estaciones.jpg" noindex />
      <Hero />
      <Video />
      <Pasos />
      <Paleta />
    </main>
  );
}
