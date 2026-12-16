(() => {
  const button = document.querySelector("[data-reset-copy]");
  if (!button || !navigator.clipboard?.writeText) return;

  const share = button.closest(".reset-share");
  const field = share.querySelector("input");
  const status = share.querySelector("[data-reset-status]");
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = button.dataset.success;
    } catch {
      field.focus();
      field.select();
      status.textContent = button.dataset.fallback;
    }
  });
})();
