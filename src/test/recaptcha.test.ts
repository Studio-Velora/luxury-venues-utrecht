import { beforeEach, describe, expect, it, vi } from "vitest";

const SITE_KEY = "6LdvtUYuAAAAAPDoiZI0HMspTSISDU5U0hI7LY-s";

describe("reCAPTCHA v3", () => {
  beforeEach(() => {
    vi.resetModules();
    document.head.innerHTML = "";
    delete window.grecaptcha;
  });

  it("hergebruikt het bestaande script en voert de gevraagde actie uit", async () => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    document.head.appendChild(script);

    const execute = vi.fn().mockResolvedValue("test-token");
    const ready = vi.fn((callback: () => void) => callback());
    window.grecaptcha = { ready, execute };

    const { getRecaptchaToken, RECAPTCHA_SITE_KEY } = await import("@/lib/recaptcha");
    await expect(getRecaptchaToken("contact")).resolves.toBe("test-token");

    expect(RECAPTCHA_SITE_KEY).toBe(SITE_KEY);
    expect(document.querySelectorAll('script[src*="recaptcha/api.js"]')).toHaveLength(1);
    expect(ready).toHaveBeenCalledOnce();
    expect(execute).toHaveBeenCalledWith(SITE_KEY, { action: "contact" });
  });

  it("laadt het script dynamisch wanneer het ontbreekt", async () => {
    const { getRecaptchaToken } = await import("@/lib/recaptcha");
    const execute = vi.fn().mockResolvedValue("dynamic-token");
    const tokenPromise = getRecaptchaToken("vacature");
    const script = document.querySelector<HTMLScriptElement>('script[src*="recaptcha/api.js"]');

    expect(script).not.toBeNull();
    expect(script?.src).toContain(`render=${SITE_KEY}`);
    expect(script?.async).toBe(true);
    expect(script?.defer).toBe(true);

    window.grecaptcha = { ready: (callback) => callback(), execute };
    script?.dispatchEvent(new Event("load"));

    await expect(tokenPromise).resolves.toBe("dynamic-token");
    expect(execute).toHaveBeenCalledWith(SITE_KEY, { action: "vacature" });
  });
});
