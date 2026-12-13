// reCAPTCHA v3 site key. Server-side verification will be added later.
const SITE_KEY = "6LdvtUYuAAAAAPDoiZI0HMspTSISDU5U0hI7LY-s";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (key: string, opts: { action: string }) => Promise<string>;
    };
  }
}

export const RECAPTCHA_SITE_KEY = SITE_KEY;

let loading: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (loading) return loading;

  loading = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[src*="recaptcha/api.js"]');
    const script = existing ?? document.createElement("script");

    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener(
      "error",
      () => {
        loading = null;
        reject(new Error("reCAPTCHA kon niet worden geladen"));
      },
      { once: true },
    );

    if (!existing) {
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });

  return loading;
}

/** Returns a reCAPTCHA v3 token, or null when loading or execution fails. */
export async function getRecaptchaToken(action: string): Promise<string | null> {
  if (typeof window === "undefined") return null;
  try {
    await loadScript();
    const g = window.grecaptcha;
    if (!g) return null;
    await new Promise<void>((resolve) => g.ready(resolve));
    return await g.execute(SITE_KEY, { action });
  } catch {
    return null;
  }
}
