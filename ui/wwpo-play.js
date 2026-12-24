(() => {
  "use strict";
  const scene = document.querySelector("[data-play]");
  if (!scene) return;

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

  const game = scene.querySelector("[data-round-game]");
  const seats = [...game.querySelectorAll("[data-seat]")];
  const rounds = [...game.querySelectorAll("[data-round]")];
  const ready = game.querySelector("[data-seat-menu]");
  const meter = game.querySelector("meter");
  const roundCount = game.querySelector("[data-round-count]");
  let active = null;
  let started = false;

  const room = game.querySelector("[data-avatar-room]");
  const lastChoice = new Map();

  function enterChair(round) {
    if (!room) return;
    const side = round.dataset.round;
    const previousSide = room.dataset.side;
    const received = previousSide !== side && lastChoice.get(previousSide);
    room.dataset.side = side;
    delete room.dataset.pose;
    room.querySelector("[data-room-left]").textContent = room.dataset[side === "quiet" ? "you" : "other"];
    room.querySelector("[data-room-right]").textContent = room.dataset[side === "push" ? "you" : "other"];
    const perspective = round.querySelector("[data-room-perspective]");
    perspective.hidden = !received;
    perspective.querySelector("p").textContent = received?.dataset.impact || "";
  }

  function showLanding(round, option, outcome) {
    if (!room) return;
    const side = round.dataset.round;
    const previous = lastChoice.get(side);
    const changed = previous && previous !== option;
    outcome.querySelector("[data-room-impact]").textContent = option.dataset.impact;
    const comparison = outcome.querySelector("[data-room-previous]");
    comparison.textContent = changed ? previous.dataset.answer : "";
    comparison.hidden = !changed;
    outcome.querySelector("[data-room-previous-label]").hidden = !changed;
    const replayBadge = room.querySelector("[data-room-badge]");
    if (changed && replayBadge.hidden) {
      replayBadge.hidden = false;
      room.querySelector("[data-room-announcer]").textContent = replayBadge.textContent;
    }
    lastChoice.set(side, option);
    room.dataset.pose = option.dataset.pose;
  }

  function choose(seat) {
    active = rounds.find(round => round.dataset.round === seat);
    ready.hidden = true;
    for (const round of rounds) {
      round.hidden = round !== active;
    }
    resetMove(active);
    enterChair(active);
    active.querySelector("h3").focus();
    if (!started) {
      started = true;
      report("scene_start");
    }
  }

  function resetMove(round) {
    round.querySelector("[data-outcome]").hidden = true;
    for (const option of round.querySelectorAll("[data-move]")) {
      option.setAttribute("aria-pressed", "false");
    }
  }

  for (const seat of seats) {
    seat.addEventListener("click", () => choose(seat.dataset.seat));
  }

  for (const round of rounds) {
    const options = [...round.querySelectorAll("[data-move]")];
    const outcome = round.querySelector("[data-outcome]");
    for (const option of options) {
      option.addEventListener("click", () => {
        options.forEach(item => item.setAttribute("aria-pressed", String(item === option)));
        showLanding(round, option, outcome);
        outcome.querySelector("[data-said]").textContent = option.textContent.trim();
        outcome.querySelector("[data-answer]").textContent = option.dataset.answer;
        outcome.querySelector("[data-takeaway]").textContent = option.dataset.takeaway;
        outcome.hidden = false;
        outcome.focus();
        document.dispatchEvent(new Event("ssr-pair-move"));
        const before = seen.size;
        seen.add(round.dataset.round);
        meter.value = seen.size;
        roundCount.textContent = seen.size + " / " + rounds.length;
        progress.textContent = progress.dataset["step" + seen.size];
        if (before === 1 && seen.size === rounds.length) {
          document.querySelectorAll("[data-solo-invite]").forEach(link => { link.hidden = false; });
          report("scene_both_chairs");
          if (!awarded) claim.hidden = false;
          rehearsal.hidden = false;
        }
      });
    }
    round.querySelector("[data-retry]").addEventListener("click", () => {
      resetMove(round);
      if (room) delete room.dataset.pose;
      options[0].focus();
    });
    round.querySelector("[data-swap]").addEventListener("click", () => {
      choose(rounds.find(other => other !== round).dataset.round);
    });
  }
  const fallback = scene.querySelector("[data-chair-fallback]");
  fallback.hidden = true;
  scene.querySelector("[data-chair-intro]").hidden = true;
  game.hidden = false;
  if (room) scene.querySelector("[data-room-fallback]").hidden = true;
  document.addEventListener("ssr-pair-seat", event => {
    if (document.querySelector("[data-pair]") && rounds.some(round => round.dataset.round === event.detail)) {
      choose(event.detail);
    }
  });

  claim.addEventListener("click", () => {
    if (awarded || seen.size !== rounds.length) return;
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
