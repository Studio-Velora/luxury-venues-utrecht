import type { ReactNode } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RECAPTCHA_SITE_KEY } from "@/lib/recaptcha";
import { cn } from "@/lib/utils";

export type FormErrors = Partial<
  Record<
    | "name" | "passwordConfirm" | "email" | "phone" | "subject" | "message" | "complaint" | "role" | "motivation"
    | "eventType" | "date" | "daypart" | "guests" | "hall" | "notes" | "password" | "terms" | "form",
    string
  >
>;

export const fieldClass =
  "h-12 rounded-none border-0 border-b border-input bg-transparent px-0 text-base text-foreground shadow-none placeholder:text-muted-foreground/60 focus-visible:border-gold focus-visible:ring-0";

export const areaClass =
  "min-h-32 rounded-none border border-input bg-transparent p-4 text-base text-foreground shadow-none placeholder:text-muted-foreground/60 focus-visible:border-gold focus-visible:ring-0";

export function Field({
  label,
  htmlFor,
  children,
  error,
  className,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  error?: string | undefined;
  className?: string | undefined;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={htmlFor} className="eyebrow text-[0.62rem] text-muted-foreground">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function RecaptchaNotice() {
  return (
    <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
      <span>
        Dit formulier wordt beschermd door reCAPTCHA
        {RECAPTCHA_SITE_KEY ? "" : " (wordt binnenkort geactiveerd)"}. Het privacybeleid en de
        servicevoorwaarden van Google zijn van toepassing.
      </span>
    </p>
  );
}

export function FormSuccess({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-card border border-border shadow-sm p-10 text-center md:p-14" role="status">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-gold text-gold">
        <Check className="size-6" aria-hidden />
      </span>
      <h3 className="mt-8 text-3xl text-foreground md:text-4xl">{title}</h3>
      <div className="mx-auto mt-5 max-w-md text-muted-foreground">{children}</div>
    </div>
  );
}
