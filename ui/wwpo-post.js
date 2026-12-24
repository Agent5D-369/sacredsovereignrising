(() => {
  "use strict";

  const post = new URLSearchParams(location.search).get("post");
  if (!/^(?:fb-switch-(?:(?:launch|followup)-(?:en|es)|reel-en)|qa-switch)$/.test(post)) return;

  const pair = document.documentElement.lang === "es" ? "/es/jugar/juntos/" : "/play/together/";
  for (const link of document.querySelectorAll('a[href^="' + pair + '"], header a[hreflang]')) {
    const url = new URL(link.href);
    url.searchParams.set("post", post);
    link.href = url.href;
  }
})();
