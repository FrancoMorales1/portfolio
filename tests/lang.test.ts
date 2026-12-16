/** Idioma por defecto de `/` según Accept-Language (ticket T-002, CA1). */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { preferredLang } from "../src/lib/lang";

describe("preferredLang", () => {
  it("elige el idioma soportado con mayor q, aunque no sea el primero", () => {
    assert.equal(preferredLang("fr-FR,fr;q=0.9,en;q=0.8"), "en");
    assert.equal(preferredLang("en;q=0.5,es-AR;q=0.9"), "es");
  });

  it("acepta variantes regionales y mayúsculas", () => {
    assert.equal(preferredLang("EN-gb"), "en");
    assert.equal(preferredLang("es-419,es;q=0.9"), "es");
  });

  it("ante empate de q respeta el orden del navegador", () => {
    assert.equal(preferredLang("en,es"), "en");
    assert.equal(preferredLang("es,en"), "es");
  });

  it("ignora idiomas con q=0", () => {
    assert.equal(preferredLang("en;q=0,es;q=0.1"), "es");
  });

  it("usa español sin coincidencias o con entrada vacía o rota", () => {
    assert.equal(preferredLang("fr,de;q=0.8"), "es");
    assert.equal(preferredLang(""), "es");
    assert.equal(preferredLang(null), "es");
    assert.equal(preferredLang(";;q=abc,,"), "es");
  });
});
