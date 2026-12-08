import { useState } from "react";
import { Play } from "lucide-react";
import { useI18n } from "@/i18n";

// Video YouTube 16:9. Finché non si preme play si vede solo l'anteprima ospitata sul sito:
// l'iframe di youtube-nocookie.com (e quindi ogni dato a YouTube) si carica solo al click.
// Dichiarato nelle politiche di cookie e privacy (ES e IT): un video in una pagina nuova va citato lì.
// Anteprima: JPEG progressivo in client/public (da img.youtube.com/vi/<id>/maxresdefault.jpg).
export function YouTubeVideo({ id, poster, title, play }: { id: string; poster: string; title: string; play: string }) {
  const { lang, t, href } = useI18n();
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-teal-dark">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${lang}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label={play}>
            <img src={poster} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
            <span className="absolute inset-0 bg-teal-dark/15 transition-colors group-hover:bg-teal-dark/5" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-teal shadow-lg transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" aria-hidden="true">
              <Play size={30} strokeWidth={1.75} className="ml-1 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[0.8125rem] leading-6 text-teal-dark/70">
        {t.youtube.note}{" "}
        <a href={href("cookies")} className="underline underline-offset-2 hover:text-teal-dark">{t.youtube.noteLink}</a>
      </figcaption>
    </figure>
  );
}
