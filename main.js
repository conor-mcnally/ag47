// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// ---------------------------------------------------------------------------
// Email: put together here so scrapers reading the raw HTML don't see it.
// ---------------------------------------------------------------------------
(function email() {
  const link = document.getElementById("email");
  const copyBtn = document.getElementById("copy-email");
  const status = document.getElementById("copied");
  if (!link) return;

  const address = `${link.dataset.user}@${link.dataset.domain}`;
  link.href = `mailto:${address}`;
  document.getElementById("email-text").textContent = address;

  if (!copyBtn) return;
  copyBtn.hidden = false;
  const label = copyBtn.querySelector("span");
  let timer;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
      label.textContent = "Copied";
      status.textContent = `${address} copied to your clipboard`;
    } catch {
      // Clipboard blocked (old browser or insecure context): select the text instead
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("email-text"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      label.textContent = "Press ⌘C / Ctrl+C";
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      label.textContent = "Copy email";
      status.textContent = "";
    }, 2200);
  });
})();
