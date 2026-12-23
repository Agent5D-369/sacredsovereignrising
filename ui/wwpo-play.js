(() => {
  "use strict";
  const scene = document.querySelector("[data-play]");
  if (!scene) return;

  const chairs = [...scene.querySelectorAll("[data-chair]")];
  const seen = new Set();
  const progress = scene.querySelector("[data-progress]");
  const claim = scene.querySelector("[data-claim]");
  const badge = scene.querySelector("[data-badge]");
  const save = scene.querySelector("[data-save-badge]");
  const clear = scene.querySelector("[data-clear-badge]");
  const link = scene.querySelector("[data-share-link]");
  const share = scene.querySelector("[data-share]");
  const shareStatus = scene.querySelector("[data-share-status]");
  const rehearsal = scene.querySelector("[data-rehearsal]");
  const response = rehearsal.querySelector("[data-rehearsal-response]");
  const badgeKey = "ssr-play-both-sides-first-badge";
  let awarded = false;
  let rehearsed = false;
  let reportedShare = false;

  function report(action) {
    document.dispatchEvent(new CustomEvent("ssr-play-action", {detail: action}));
  }

  function showBadge() {
    awarded = true;
    badge.hidden = false;
    claim.hidden = true;
  }

  try {
    if (localStorage.getItem(badgeKey) === "saved") {
      showBadge();
      save.hidden = true;
      clear.hidden = false;
    }
  } catch {
    save.hidden = true;
  }

  for (const chair of chairs) {
    chair.addEventListener("toggle", () => {
      if (!chair.open || seen.has(chair)) return;
      seen.add(chair);
      progress.textContent = progress.dataset["step" + seen.size];
      if (seen.size === 1) report("scene_start");
      if (seen.size === chairs.length && !awarded) {
        claim.hidden = false;
      }
      if (seen.size === chairs.length) rehearsal.hidden = false;
    });
  }
  claim.addEventListener("click", () => {
    if (awarded || seen.size !== chairs.length) return;
    showBadge();
    badge.focus();
    report("scene_badge");
  });

  for (const reply of rehearsal.querySelectorAll("[data-reply]")) {
    reply.addEventListener("click", () => {
      response.textContent = reply.dataset.reply;
      if (!rehearsed) {
        rehearsed = true;
        report("scene_rehearsal");
      }
    });
  }

  save.addEventListener("click", () => {
    try {
      localStorage.setItem(badgeKey, "saved");
      save.hidden = true;
      clear.hidden = false;
      clear.focus();
    } catch {
      badge.querySelector("[data-badge-status]").textContent = save.dataset.unavailable;
    }
  });
  clear.addEventListener("click", () => {
    try {
      localStorage.removeItem(badgeKey);
      clear.hidden = true;
      save.hidden = false;
      save.focus();
    } catch {
      badge.querySelector("[data-badge-status]").textContent = clear.dataset.unavailable;
    }
  });

  share.hidden = false;
  share.addEventListener("click", async () => {
    try {
      if (navigator.share) {
        await navigator.share({title: document.querySelector("h1").textContent, url: link.value});
        shareStatus.textContent = share.dataset.shared;
      } else {
        await navigator.clipboard.writeText(link.value);
        shareStatus.textContent = share.dataset.copied;
      }
      if (!reportedShare) {
        reportedShare = true;
        report("scene_share");
      }
    } catch (error) {
      if (error.name === "AbortError") return;
      link.focus();
      link.select();
      shareStatus.textContent = share.dataset.manual;
    }
  });
})();
