import { LANGS, type Lang } from "@/data/cv";

const DEFAULT_LANG: Lang = "es";

/**
 * Idioma soportado que más prefiere el navegador según `Accept-Language` (RFC 9110):
 * mayor `q` primero; ante empate, el orden del header. Sin coincidencias, español.
 */
export function preferredLang(acceptLanguage: string | null): Lang {
  const candidates = (acceptLanguage ?? "")
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const q = qParam ? Number(qParam.slice(2)) : 1;
      const lang = LANGS.find((l) => tag === l || tag.startsWith(`${l}-`));
      return { lang, q: Number.isFinite(q) ? q : 0, index };
    })
    .filter((c): c is { lang: Lang; q: number; index: number } => Boolean(c.lang) && c.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);
  return candidates[0]?.lang ?? DEFAULT_LANG;
}
