// reCAPTCHA v3 placeholder. Set VITE_RECAPTCHA_SITE_KEY to activate; until then
// forms submit without a token. Server-side verification will be added later.
declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (key: string, opts: { action: string }) => Promise<string>;
    };
  }
}

export const RECAPTCHA_SITE_KEY = import.meta.env["VITE_RECAPTCHA_SITE_KEY"] as string | undefined;

let loading: Promise<void> | null = null;

function loadScript(key: string): Promise<void> {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("reCAPTCHA kon niet worden geladen"));
    document.head.appendChild(s);
  });
  return loading;
}

/** Returns a reCAPTCHA v3 token, or null when no site key is configured. */
export async function getRecaptchaToken(action: string): Promise<string | null> {
  if (!RECAPTCHA_SITE_KEY || typeof window === "undefined") return null;
  try {
    await loadScript(RECAPTCHA_SITE_KEY);
    const g = window.grecaptcha;
    if (!g) return null;
    await new Promise<void>((r) => g.ready(r));
    return await g.execute(RECAPTCHA_SITE_KEY, { action });
  } catch {
    return null;
  }
}
