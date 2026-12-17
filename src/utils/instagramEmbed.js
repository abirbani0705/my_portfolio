const INSTAGRAM_EMBED_SCRIPT_SRC = "https://www.instagram.com/embed.js";
let loadPromise = null;

/**
 * Loads Instagram's official embed.js once per session (without duplicate script tags)
 * and initializes visible Instagram blockquotes reliably inside open modals.
 */
export function ensureInstagramEmbedProcessed() {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const runProcess = () => {
    try {
      if (window.instgrm?.Embeds?.process) {
        window.instgrm.Embeds.process();
      }
    } catch {
      // ignore transient third-party script errors
    }
  };

  if (window.instgrm?.Embeds?.process) {
    window.requestAnimationFrame(() => {
      runProcess();
      window.setTimeout(runProcess, 120);
    });
    return;
  }

  if (!loadPromise) {
    loadPromise = new Promise((resolve) => {
      const existing = document.querySelector(`script[src="${INSTAGRAM_EMBED_SCRIPT_SRC}"]`);
      if (existing) {
        const finalize = () => {
          window.requestAnimationFrame(runProcess);
          resolve();
        };
        if (window.instgrm?.Embeds?.process) {
          finalize();
        } else {
          existing.addEventListener("load", finalize, { once: true });
        }
        return;
      }

      const script = document.createElement("script");
      script.src = INSTAGRAM_EMBED_SCRIPT_SRC;
      script.async = true;
      script.onload = () => {
        window.requestAnimationFrame(() => {
          runProcess();
          window.setTimeout(runProcess, 120);
        });
        resolve();
      };
      script.onerror = () => resolve();
      document.body.appendChild(script);
    });
  } else {
    loadPromise.then(() => {
      window.requestAnimationFrame(runProcess);
    });
  }
}
