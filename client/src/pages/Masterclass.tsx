import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal, Eyebrow, HoneypotField, PrivacyConsent } from "@/components/site";
import { Seo } from "@/components/Seo";
import { enviarFormulario } from "@/lib/contact";
import { useI18n } from "@/i18n";

// Pagina della masterclass (/masterclass-estilo-personal). Sostituisce il popup che si
// apriva da solo su ogni pagina: l'iscrizione è la stessa (POST /api/contact con
// tipo "masterclass"), qui con spazio per spiegare di cosa si tratta.
// Hero tipografico, senza foto: la foto in <Seo> serve solo all'anteprima social.

const SECTION_TITLE = "text-4xl md:text-5xl font-semibold leading-[1.08]";
const BODY = "text-teal-dark/80 md:text-lg leading-8";
const ANCHOR_OFFSET = "scroll-mt-8 sm:scroll-mt-[136px]";

function Hero() {
  const { t } = useI18n();
  const c = t.masterclass.hero;
  return (
    <section className="bg-stone-lightest">
      <div className="container-brand py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02]">
            {c.titleBefore}{" "}
            <span className="block font-script text-teal font-medium">{c.titleScript}</span>
          </h1>
          <p className={`mt-8 ${BODY}`}>{c.text}</p>
          <div className="mt-10">
            <a href="#inscripcion" className="btn-primary">{c.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Aprenderas() {
  const { t } = useI18n();
  const c = t.masterclass.aprenderas;
  return (
    <section className="py-20 md:py-24 lg:py-32">
      <div className="container-brand">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`${SECTION_TITLE} max-w-3xl`}>{c.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {c.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="h-full rounded-2xl bg-stone-lightest p-8">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-teal-dark/80 leading-7">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ParaQuien() {
  const { t } = useI18n();
  const c = t.masterclass.paraQuien;
  return (
    <section className="py-20 md:py-24 bg-teal-lightest">
      <div className="container-brand max-w-3xl">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={SECTION_TITLE}>{c.title}</h2>
          <ul className="mt-10 space-y-4">
            {c.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-teal-dark/80 md:text-lg leading-8">
                <Check size={20} className="mt-1.5 shrink-0 text-teal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function ComoFunciona() {
  const { t } = useI18n();
  const c = t.masterclass.comoFunciona;
  return (
    <section className="py-20 md:py-24 lg:py-32">
      <div className="container-brand">
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`${SECTION_TITLE} max-w-3xl`}>{c.title}</h2>
        </Reveal>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {c.items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 80}>
                <p className="font-serif text-5xl font-semibold text-teal">{i + 1}</p>
                <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-teal-dark/80 leading-7">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Inscripcion() {
  const { lang, t } = useI18n();
  const c = t.masterclass.form;
  const f = t.form;
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError(false);
    const ok = await enviarFormulario(e.currentTarget, "masterclass", lang);
    setSending(false);
    if (ok) setDone(true);
    else setError(true);
  }

  return (
    <section id="inscripcion" className={`py-20 md:py-24 lg:py-32 bg-stone-lightest ${ANCHOR_OFFSET}`}>
      <div className="container-brand max-w-xl">
        {done ? (
          <div className="py-10 text-center">
            <p className="font-serif text-4xl font-semibold">{c.thanksTitle}</p>
            <p className="mt-4 text-teal-dark/80 leading-8">{c.thanksText}</p>
          </div>
        ) : (
          <>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className={SECTION_TITLE}>{c.title}</h2>
            <p className={`mt-6 ${BODY}`}>{c.text}</p>
            <form className="relative mt-10 space-y-4" onSubmit={onSubmit}>
              <HoneypotField />
              <div>
                <label htmlFor="mc-nombre" className="block text-sm font-medium text-teal-dark mb-1">{f.nombre}</label>
                <input id="mc-nombre" name="nombre" required placeholder={f.nombrePh} className="input-brand" />
              </div>
              <div>
                <label htmlFor="mc-email" className="block text-sm font-medium text-teal-dark mb-1">{f.email}</label>
                <input id="mc-email" name="email" type="email" required placeholder={f.emailPh} className="input-brand" />
              </div>
              <div>
                <label htmlFor="mc-ciudad" className="block text-sm font-medium text-teal-dark mb-1">
                  {f.ciudad} <span className="font-normal text-teal-dark/60">{f.opcional}</span>
                </label>
                <input id="mc-ciudad" name="ciudad" placeholder={f.ciudadPh} className="input-brand" />
              </div>
              <PrivacyConsent id="mc-privacidad" finalidad={c.finalidad} />
              {error && <p role="alert" className="text-sm text-red-700">{c.error}</p>}
              <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
                {sending ? f.sending : c.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

export default function Masterclass() {
  const { t } = useI18n();
  return (
    <main>
      <Seo
        title={t.masterclass.seo.title}
        description={t.masterclass.seo.description}
        page="masterclass"
        image="/barbara-bacelle-retrato-profesional-blazer-blanco-turquesa.jpg"
      />
      <Hero />
      <Aprenderas />
      <ParaQuien />
      <ComoFunciona />
      <Inscripcion />
    </main>
  );
}
