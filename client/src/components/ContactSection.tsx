import { useEffect, useRef, useState } from "react";
import { Reveal, PrivacyConsent, HoneypotField } from "@/components/site";
import { enviarFormulario } from "@/lib/contact";
import { useI18n } from "@/i18n";

/**
 * Messaggio da proporre nel campo "Mensaje". `n` identifica la richiesta: va incrementato a ogni clic
 * (anche con lo stesso testo), perché il form applica una richiesta solo quando `n` cambia.
 */
export type ContactPrefill = { text: string; n: number };

/**
 * Sezione #contacto con il form (POST /api/contact, tipo "contacto"). Usata in home e nella pagina Armocromía.
 * `prefill` (facoltativo) propone un messaggio, ad es. la modalità scelta con un pulsante "Reserva…":
 * lo scrive solo se il campo è vuoto o contiene ancora il messaggio proposto prima, quindi non cancella
 * mai quello che la persona ha scritto. Dopo un invio riuscito, una nuova richiesta riapre il form.
 * Senza `prefill` il campo resta vuoto come sempre.
 */
export function ContactSection({ prefill }: { prefill?: ContactPrefill }) {
  const { lang, t } = useI18n();
  const c = t.home.contacto;
  const f = t.form;
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const mensajeRef = useRef<HTMLTextAreaElement>(null);
  const appliedN = useRef<number | null>(null);
  const lastProposed = useRef("");

  useEffect(() => {
    if (!prefill || prefill.n === appliedN.current) return;
    // Form già inviato: lo si riapre; l'effetto riparte con `sent` false e scrive il messaggio.
    if (sent) { setSent(false); return; }
    const el = mensajeRef.current;
    if (!el) return;
    appliedN.current = prefill.n;
    if (el.value.trim() === "" || el.value === lastProposed.current) {
      el.value = prefill.text;
      lastProposed.current = prefill.text;
    }
  }, [prefill, sent]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError(false);
    const ok = await enviarFormulario(e.currentTarget, "contacto", lang);
    setSending(false);
    if (ok) setSent(true);
    else setError(true);
  }

  return (
    <section id="contacto" className="py-20 md:py-24 lg:py-32 bg-teal-dark text-white scroll-mt-20">
      <div className="container-brand grid gap-12 lg:gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow !text-white/70 mb-4">{c.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl font-semibold leading-[1.08] !text-white">
            {c.title}
          </h2>
          <p className="mt-6 text-white/80 md:text-lg leading-8 max-w-xl">
            {c.text}
          </p>
          <div className="mt-10 space-y-3 text-white/90">
            <p><a href="mailto:hola@barbarabacelle.es" className="hover:text-teal-lighter transition-colors">hola@barbarabacelle.es</a></p>
            <p><a href="tel:+34640907062" className="hover:text-teal-lighter transition-colors">+34 640 90 70 62</a></p>
            <p className="text-white/70">{c.place}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          {sent ? (
            <div className="rounded-2xl bg-white/10 p-8 md:p-10 text-center">
              <p className="font-serif text-3xl font-semibold">{c.thanksTitle}</p>
              <p className="mt-3 text-white/80">{c.thanksText}</p>
            </div>
          ) : (
            <form className="relative rounded-2xl bg-white p-6 md:p-10 space-y-5" onSubmit={onSubmit}>
              <HoneypotField />
              <div>
                <label htmlFor="c-nombre" className="block text-sm font-medium text-teal-dark mb-1">{f.nombre}</label>
                <input id="c-nombre" name="nombre" required placeholder={f.nombrePh} className="input-brand" />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-sm font-medium text-teal-dark mb-1">{f.email}</label>
                <input id="c-email" name="email" type="email" required placeholder={f.emailPh} className="input-brand" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-ciudad" className="block text-sm font-medium text-teal-dark mb-1">{f.ciudad} <span className="font-normal text-teal-dark/60">{f.opcional}</span></label>
                  <input id="c-ciudad" name="ciudad" placeholder={f.ciudadPh} className="input-brand" />
                </div>
                <div>
                  <label htmlFor="c-telefono" className="block text-sm font-medium text-teal-dark mb-1">{f.telefono} <span className="font-normal text-teal-dark/60">{f.opcional}</span></label>
                  <input id="c-telefono" name="telefono" type="tel" placeholder={f.telefonoPh} className="input-brand" />
                </div>
              </div>
              <div>
                <label htmlFor="c-mensaje" className="block text-sm font-medium text-teal-dark mb-1">{c.mensaje}</label>
                <textarea ref={mensajeRef} id="c-mensaje" name="mensaje" required rows={5} placeholder={c.mensajePh} className="input-brand !min-h-0 py-3 resize-none" />
              </div>
              <PrivacyConsent id="c-privacidad" finalidad={c.finalidad} />
              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {c.error}
                </p>
              )}
              <button type="submit" disabled={sending} className="btn-primary w-full disabled:opacity-60">
                {sending ? f.sending : c.submit}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
