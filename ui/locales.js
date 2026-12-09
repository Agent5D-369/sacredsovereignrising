/* Resolve language links while keeping in-progress reflections on the device. */
window.SSRLocale = (() => {
  const routes = [
    ["/", "/es/"], ["/start/", "/es/espejo/"], ["/journey/", "/es/seis-lunas/"],
    ["/founder/", "/es/fundador/"],
    ["/community/", "/es/circulos/"], ["/community/guide.html", "/es/circulos/guia/"],
    ["/assessment.html", "/es/evaluacion/"], ["/origin-map.html", "/es/mapa-de-origen/"],
    ["/framework.html", "/es/marco/"], ["/thank-you.html", "/es/gracias/"],
    ["/privacy/", "/es/privacidad/"], ["/resources/", "/resources/es/"],
    ["/movement/", "/movement/es/"], ["/participation/", "/es/participacion/"],
  ];
  const sourceLang = document.documentElement.lang;
  function localized(href, language) {
    const url = new URL(href, location.href);
    if (url.origin !== location.origin) return url.href;
    const path = url.pathname.replace(/\/index\.html$/, "/");
    const pair = routes.find(row => row.includes(path));
    if (pair) url.pathname = pair[language === "es" ? 1 : 0];
    url.searchParams.delete("lang");
    return url.pathname + url.search + url.hash;
  }
  // Only the canonical production deployment can offer the new public routes.
  // A private invitation never inherits a host, query, fragment or visitor choice.
  function publicInvitation(destination, language, eventId = "") {
    const domain = "https://sacredsovereignrising.com";
    const released = location.origin === domain || location.origin === "https://www.sacredsovereignrising.com";
    const spanish = language === "es";
    const paths = {
      home: ["/", "/es/"],
      map: ["/origin-map.html", "/es/mapa-de-origen/"],
      journey: ["/journey/", "/es/seis-lunas/"],
      circle: ["/community/", "/es/circulos/"],
    };
    if (!Object.hasOwn(paths, destination)) throw new Error("Unknown public invitation.");
    const fallback = destination === "map" ? "/origin-map.html" : "/";
    const url = new URL(released ? paths[destination][spanish ? 1 : 0] : fallback, domain);
    if (released && destination === "circle" && /^[a-f0-9]{16}$/.test(eventId))
      url.searchParams.set("event", eventId);
    const notice = !released && spanish ? "El enlace abre una página en inglés." : "";
    return {url: url.href, notice, released};
  }
  function activate(language, control) {
    const target = localized(location.href, language);
    if (location.pathname + location.search + location.hash !== target)
      history.replaceState(history.state, "", target);
    control.href = localized(location.href, language === "es" ? "en" : "es");
    control.hreflang = control.lang = language === "es" ? "en" : "es";
    for (const link of document.querySelectorAll("a[data-ssr-notice]")) {
      link.href = localized("/participation/", language);
      link.textContent = language === "es" ? "Participación y privacidad" : "Participation and privacy";
    }
    for (const link of document.querySelectorAll("a[data-ssr-purpose]")) {
      if (link.lang === language) continue;
      const oldHref = link.getAttribute("href");
      const oldLabel = link.textContent;
      link.href = link.dataset.alternateHref;
      link.textContent = link.dataset.alternateLabel;
      link.dataset.alternateHref = oldHref;
      link.dataset.alternateLabel = oldLabel;
      link.lang = language;
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    const alternate = document.querySelector('link[hreflang="' + language + '"]');
    if (canonical && alternate) canonical.href = alternate.href;
    if (alternate && alternate.title) document.title = alternate.title;
  }
  const requested = new URLSearchParams(location.search).get("lang");
  return {sourceLang, initial: ["en","es"].includes(requested) ? requested : sourceLang,
          localized, activate, publicInvitation};
})();
