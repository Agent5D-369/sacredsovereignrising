(() => {
  "use strict";

  const root = document.querySelector("[data-pair]");
  const endpoint = root.dataset.endpoint;
  const words = key => root.dataset[key];
  const status = root.querySelector("[data-pair-status]");
  const entry = root.querySelector("[data-pair-entry]");
  const start = root.querySelector("[data-pair-start]");
  const waiting = root.querySelector("[data-pair-waiting]");
  const field = waiting.querySelector("input");
  const copy = waiting.querySelector("[data-pair-copy]") || waiting.querySelector("button");
  const share = waiting.querySelector("[data-pair-share]");
  const entryParams = new URLSearchParams(location.search);
  const fromSolo = entryParams.get("from") === "solo";
  const post = entryParams.get("post");
  const verifiedPost = /^(?:fb-switch-(?:(?:launch|followup)-(?:en|es)|reel-en)|qa-switch)$/.test(post) ? post : null;
  const scene = document.querySelector("[data-pair-scene]");
  const turn = document.querySelector("[data-pair-turn]");
  const ready = turn.querySelector("button");
  const end = root.querySelector("[data-pair-end]");
  const integration = end.querySelector("[data-pair-prompt]");
  const leave = root.querySelector("[data-pair-leave]");
  const solo = root.querySelector("[data-pair-solo]");
  const locale = document.querySelector("[data-pair-language]");
  const storage = "ssr-play-together-room";
  const tokenPattern = /^[A-Za-z0-9_-]{32}$/;
  const parts = location.hash.slice(1).split(".");
  const incoming = parts.length === 2 && parts.every(x => tokenPattern.test(x)) ? parts : null;
  const guestKey = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24))))
    .replaceAll("+", "-").replaceAll("/", "_");
  let member = null;
  let phase = null;
  let moved = false;
  let marked = false;
  let pending = false;
  let queuedReady = null;
  let poll;

  if (incoming) locale.hash = location.hash;
  else {
    const languageUrl = new URL(locale.href);
    if (fromSolo) languageUrl.searchParams.set("from", "solo");
    if (verifiedPost) languageUrl.searchParams.set("post", verifiedPost);
    locale.href = languageUrl.href;
  }
  if (location.hash) history.replaceState(null, "", location.pathname);
  try {
    const saved = JSON.parse(sessionStorage.getItem(storage));
    if (saved && tokenPattern.test(saved.id) && tokenPattern.test(saved.key) &&
        (!incoming || saved.id === incoming[0])) member = saved;
  } catch {
    // The room still works when browser storage is unavailable.
  }

  function say(key) {
    const value = words(key) || "";
    if (status.textContent !== value) status.textContent = value;
  }

  async function api(body) {
    const response = await fetch(endpoint + "/v1/room", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(7_000),
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "errorNetwork");
    return data;
  }

  function save(value) {
    try {
      if (value) sessionStorage.setItem(storage, JSON.stringify(value));
      else sessionStorage.removeItem(storage);
    } catch {
      // A room can still be played in this open tab.
    }
  }

  function finish(key) {
    clearInterval(poll);
    member = null;
    save(null);
    for (const area of [entry, waiting, scene, turn, end, leave]) area.hidden = true;
    say(key);
    solo.focus();
  }

  function render(data) {
    const previous = phase;
    phase = data.phase;
    entry.hidden = true;
    leave.hidden = false;
    waiting.hidden = phase !== 0;
    scene.hidden = turn.hidden = phase !== 1 && phase !== 2;
    end.hidden = phase !== 3;
    if (phase === 0) {
      const invite = new URL(location.pathname, location.origin);
      invite.hash = member.id + "." + member.invite;
      field.value = invite.href;
      say("statusWaiting");
      return;
    }
    locale.hash = "";
    if (phase === 3) {
      say("statusFinished");
      if (previous !== phase) end.querySelector("h2").focus();
      return;
    }
    if (previous !== phase) {
      moved = false;
      marked = false;
      document.dispatchEvent(new CustomEvent("ssr-pair-seat", {detail: data.seat}));
    }
    marked = data.ready;
    ready.disabled = !moved || marked;
    say(data.ready ? "statusReady" : data.otherReady ? "statusOtherReady" :
        phase === 1 ? "statusFirst" : "statusSecond");
  }

  function errorKey(error) {
    return {ended: "errorEnded", taken: "errorTaken", busy: "errorBusy"}[error.message] || "errorNetwork";
  }

  async function update(action, extra = {}) {
    if (pending || !member) return;
    pending = true;
    const current = member;
    try {
      const data = await api({action, id: current.id, key: current.key, ...extra});
      if (member === current) render(data);
    } catch (error) {
      if (member !== current) return;
      if (error.message === "ended") finish("errorEnded");
      else say(errorKey(error));
    } finally {
      pending = false;
      const queued = queuedReady;
      queuedReady = null;
      if (queued === phase && (phase === 1 || phase === 2) && member) update("ready", {phase});
    }
  }

  function connect() {
    if (poll) clearInterval(poll);
    poll = setInterval(() => {
      if (!document.hidden) update("status");
    }, 1800);
  }

  start.textContent = words(incoming ? "join" : "create");
  start.addEventListener("click", async () => {
    start.disabled = true;
    try {
      const request = incoming ? {action: "join", consent: true, id: incoming[0], invite: incoming[1], guestKey}
        : {action: "create", consent: true, source: fromSolo ? "solo" : "direct", ...(verifiedPost ? {post: verifiedPost} : {})};
      const result = await api(request);
      member = {id: result.id, key: result.key, invite: result.invite};
      save(member);
      render(result);
      connect();
    } catch (error) {
      say(errorKey(error));
    } finally {
      start.disabled = false;
    }
  });

  if (share && typeof navigator.share === "function") {
    share.hidden = false;
    share.addEventListener("click", async () => {
      try {
        await navigator.share({url: field.value});
      } catch (error) {
        if (error.name !== "AbortError") copy.focus();
      }
    });
  }
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      say("statusCopied");
    } catch {
      field.focus();
      field.select();
    }
  });

  document.addEventListener("ssr-pair-move", () => {
    if (phase === 1 || phase === 2) {
      moved = true;
      ready.disabled = marked;
    }
  });
  ready.addEventListener("click", () => {
    if (moved && !marked) {
      ready.disabled = true;
      if (pending) queuedReady = phase;
      else update("ready", {phase});
    }
  });
  end.querySelector("button").addEventListener("click", () => {
    integration.hidden = false;
    integration.focus();
  });
  async function leaveRoom() {
    const current = member;
    if (!current) return;
    finish("statusLeft");
    try {
      await api({action: "leave", id: current.id, key: current.key});
    } catch (error) {
      if (error.message !== "ended") say("statusLeftOffline");
    }
  }
  leave.addEventListener("click", leaveRoom);
  root.querySelector("[data-pair-skip]").addEventListener("click", leaveRoom);
  solo.addEventListener("click", async event => {
    if (!member) return;
    event.preventDefault();
    await leaveRoom();
    location.assign(solo.href);
  });
  if (member) {
    entry.hidden = true;
    leave.hidden = false;
    update("status");
    connect();
  }
  root.hidden = false;
})();
