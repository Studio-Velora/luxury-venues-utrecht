import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function AuthCard({ eyebrow, title, subtitle, children, footer }: { eyebrow: string; title: string; subtitle?: string | undefined; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pb-20 pt-36">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <Reveal className="bg-card border border-border shadow-sm relative w-full max-w-md p-8 shadow-deep md:p-12">
        <p className="eyebrow text-center">{eyebrow}</p>
        <h1 className="mt-5 text-center text-4xl text-foreground md:text-5xl">{title}</h1>
        <div className="gold-rule mx-auto mt-6 w-16" />
        {subtitle && <p className="mt-6 text-center text-sm text-muted-foreground">{subtitle}</p>}
        <div className="mt-10">{children}</div>
        {footer && <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">{footer}</div>}
      </Reveal>
    </div>
  );
}

export function safeRedirect(value: string | undefined, fallback = "/account"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return fallback;
  return value;
}

export function authErrorMessage(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "E-mailadres of wachtwoord is onjuist.";
  if (m.includes("email not confirmed")) return "Bevestig eerst uw e-mailadres via de link in uw mailbox.";
  if (m.includes("already registered") || m.includes("already been registered")) return "Er bestaat al een account met dit e-mailadres.";
  if (m.includes("password") && m.includes("characters")) return "Het wachtwoord moet uit minimaal 8 tekens bestaan.";
  if (m.includes("rate limit")) return "Te veel pogingen. Probeer het over enkele minuten opnieuw.";
  return "Er ging iets mis. Probeer het opnieuw.";
}
