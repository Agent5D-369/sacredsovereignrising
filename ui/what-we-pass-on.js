(() => {
  for (const group of document.querySelectorAll("[data-copy-group]")) {
    if (!navigator.clipboard?.writeText) break;
    const message = group.querySelector("blockquote");
    const button = group.querySelector("[data-copy-message]");
    const status = group.querySelector("[data-copy-status]");
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(message.textContent.trim());
        status.textContent = status.dataset.success;
      } catch {
        status.textContent = status.dataset.fallback;
      }
    });
  }

  for (const practice of document.querySelectorAll("[data-practice]")) {
    const steps = [...practice.querySelectorAll("[data-practice-step]")];
    const status = practice.querySelector("[data-practice-status]");
    const update = () => {
      const count = steps.filter(step => step.checked).length;
      status.value = status.dataset.format.replace("{n}", count).replace("{total}", steps.length);
    };
    practice.addEventListener("change", update);
    status.hidden = false;
    update();
  }
})();
