import { NextResponse, type NextRequest } from "next/server";

import { preferredLang } from "@/lib/lang";

/** `/` -> `/es` o `/en` según las preferencias de idioma del navegador (por defecto español). */
export function middleware(request: NextRequest) {
  const lang = preferredLang(request.headers.get("accept-language"));
  const response = NextResponse.redirect(new URL(`/${lang}`, request.url), 307);
  // La respuesta depende del header: que ningún cache la comparta entre idiomas.
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: "/" };
