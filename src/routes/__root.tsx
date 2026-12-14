import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = glowRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={glowRef} id="cursor-glow" aria-hidden />;
}

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AuthProvider } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { PageTransition } from "@/components/site/PageTransition";

function NotFoundComponent() {
  return (
    <div className="flex min-h-svh items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">Pagina niet gevonden</p>
        <h1 className="mt-6 text-8xl text-gold">404</h1>
        <p className="mt-6 text-muted-foreground">
          De pagina die u zoekt bestaat niet of is verplaatst.
        </p>
        <Button asChild variant="gold" size="lg" className="mt-10">
          <Link to="/">Terug naar home</Link>
        </Button>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-svh items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-4xl text-foreground">Deze pagina kon niet worden geladen</h1>
        <p className="mt-4 text-muted-foreground">
          Er ging iets mis. Probeer het opnieuw of ga terug naar de homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            variant="gold"
            size="lg"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Opnieuw proberen
          </Button>
          <Button asChild variant="goldOutline" size="lg">
            <a href="/">Naar home</a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0D0D0D" },
      { title: "Luxury Venues Utrecht | Luxe trouw- en evenementenlocatie" },
      {
        name: "description",
        content:
          "Luxury Venues Utrecht: exclusieve balzalen voor bruiloften, congressen en evenementen tot 750 gasten.",
      },
      { name: "author", content: "Luxury Venues Utrecht" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "nl_NL" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        src: "https://www.google.com/recaptcha/api.js?render=6LdvtUYuAAAAAPDoiZI0HMspTSISDU5U0hI7LY-s",
        async: true,
        defer: true,
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const isAdmin = router.state.location.pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SmoothScroll />
        {!isAdmin && <CursorGlow />}
        {!isAdmin && (
          <a
            href="#inhoud"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Direct naar inhoud
          </a>
        )}
        {!isAdmin && <SiteHeader />}
        <div id="inhoud">
          {isAdmin ? (
            <Outlet />
          ) : (
            <PageTransition>
              <Outlet />
            </PageTransition>
          )}
        </div>
        {!isAdmin && <SiteFooter />}
        <Toaster position="top-center" theme="light" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
