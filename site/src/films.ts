/**
 * Films shown on a disk's sheet, above its README, keyed by repository name. The files live in
 * `public/films/<name>/` and are served from this site, not from GitHub. A film never plays on
 * its own: it waits for the reader's click, so the site's sound and motion settings stay in
 * charge, and `preload="none"` keeps its bytes off the network until then.
 */
export interface Film {
  /** Path under public/, without a leading slash. */
  src: string;
  /** WebVTT captions under public/. */
  captions: string;
  /** A still from the film, shown before it plays. */
  poster: string;
  width: number;
  height: number;
  /** One line under the film: what it is and how long. */
  caption: string;
}

export const FILMS: Record<string, Film> = {
  "skills-for-motion": {
    src: "films/skills-for-motion/launch-60s.mp4",
    captions: "films/skills-for-motion/launch-60s.en.vtt",
    poster: "films/skills-for-motion/poster.jpg",
    width: 1280,
    height: 720,
    caption: "Launch film, 60 s, with sound and English captions.",
  },
};

/** The film's figure for the sheet, or an empty string when the disk has none. */
export function filmFigure(name: string): string {
  const film = FILMS[name];
  if (!film) return "";
  const base = import.meta.env.BASE_URL;
  return (
    `<figure class="film">` +
    `<video class="film__video" controls preload="none" playsinline width="${film.width}" height="${film.height}" poster="${base}${film.poster}">` +
    `<source src="${base}${film.src}" type="video/mp4">` +
    `<track kind="captions" srclang="en" label="English" src="${base}${film.captions}">` +
    `<a href="${base}${film.src}">Download the film</a>` +
    `</video>` +
    `<figcaption class="film__caption">${film.caption}</figcaption>` +
    `</figure>`
  );
}
