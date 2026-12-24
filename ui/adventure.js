(() => {
  "use strict";
  const root = document.querySelector("[data-adventure]");
  const key = "ssr-adventure-quests";
  const quests = [...root.querySelectorAll("[data-quest]")];
  const status = root.querySelector(".adv-status");
  const count = root.querySelector("[data-progress-text]");
  const clear = root.querySelector("[data-clear]");
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch { saved = []; }
  const marked = new Set(quests.filter(q => Array.isArray(saved) && saved.includes(q.id)).map(q => q.id));

  function sync() {
    count.hidden = false;
    count.textContent = root.dataset.progress.replace("{n}", marked.size);
    clear.hidden = marked.size === 0;
    for (const q of quests) {
      const done = marked.has(q.id);
      const button = q.querySelector("[data-mark]");
      button.hidden = false;
      button.textContent = done ? root.dataset.undo : root.dataset.complete;
      q.querySelector("[data-milestone]").hidden = !done;
      root.querySelector('[data-step="' + q.id + '"]').classList.toggle("adv-done", done);
    }
  }

  function save() {
    try {
      if (marked.size) localStorage.setItem(key, JSON.stringify([...marked]));
      else localStorage.removeItem(key);
      return true;
    } catch {
      status.textContent = root.dataset.lost;
      return false;
    }
  }

  function reveal() {
    const id = location.hash.slice(1);
    const q = quests.find(quest => quest.id === id);
    if (q) {
      q.open = true;
      q.scrollIntoView({block: "start"});
    }
    const language = document.querySelector("[data-language]");
    language.hash = q || id === "mirrors" || id === "circle" ? id : "";
  }

  for (const q of quests) {
    q.querySelector("[data-mark]").addEventListener("click", () => {
      if (marked.has(q.id)) marked.delete(q.id);
      else marked.add(q.id);
      status.textContent = "";
      save();
      sync();
    });
    const field = q.querySelector("[data-share-field]");
    const input = field.querySelector("input");
    const share = q.querySelector("[data-share]");
    const copy = q.querySelector("[data-copy]");
    function manual() {
      field.hidden = false;
      input.focus();
      input.select();
      status.textContent = root.dataset.manual;
    }
    share.hidden = typeof navigator.share !== "function";
    share.addEventListener("click", async () => {
      try { await navigator.share({title: document.querySelector("h1").textContent, url: input.value}); }
      catch (error) { if (error.name !== "AbortError") manual(); }
    });
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        status.textContent = root.dataset.copied;
      } catch { manual(); }
    });
  }
  clear.addEventListener("click", () => {
    marked.clear();
    if (save()) status.textContent = root.dataset.cleared;
    sync();
    root.querySelector("a[href='#care']").focus();
  });
  window.addEventListener("hashchange", reveal);
  sync();
  reveal();
})();
