(() => {
  "use strict";

  function revealFragment() {
    const id = location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    const library = target?.closest(".movement-library");
    if (library?.open === false) {
      library.open = true;
      target.scrollIntoView({block: "start", behavior: "instant"});
    }
    if (id === "analytics-preference" && target) target.open = true;
  }

  revealFragment();
  window.addEventListener("hashchange", revealFragment);
})();
