import { createFileRoute, Link, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { CalendarDays, FileSignature, LayoutDashboard, LogOut, MessageSquare, ShieldCheck, UserRound } from "lucide-react";

import { getSupabase } from "@/lib/supabase";
import { useAuth, displayName } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await getSupabase().auth.getUser();
    if (!data.user) {
      throw redirect({ to: "/login", search: { redirect: location.href } });
    }
    return { user: data.user };
  },
  head: () => ({
    meta: [
      { title: "Mijn Account | Luxury Venues Utrecht" },
      { name: "description", content: "Uw persoonlijke portaal bij Luxury Venues Utrecht." },
      { property: "og:title", content: "Mijn Account | Luxury Venues Utrecht" },
      { property: "og:description", content: "Uw persoonlijke portaal bij Luxury Venues Utrecht." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AccountLayout,
});

const NAV = [
  { to: "/account", label: "Overzicht", icon: LayoutDashboard, exact: true },
  { to: "/account/boekingen", label: "Mijn Boekingen", icon: CalendarDays, exact: false },
  { to: "/account/contracten", label: "Mijn Contracten", icon: FileSignature, exact: false },
  { to: "/account/berichten", label: "Berichten", icon: MessageSquare, exact: false },
  { to: "/account/profiel", label: "Profiel", icon: UserRound, exact: false },
  { to: "/account/beveiliging", label: "Beveiliging", icon: ShieldCheck, exact: false },
] as const;

function AccountLayout() {
  const { user } = useAuth();
  const ctx = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const current = user ?? ctx.user;

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await getSupabase().auth.signOut();
    navigate({ to: "/login", replace: true });
  }

  return (
    <div className="pb-24 pt-32 md:pt-40">
      <div className="container-lux grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="bg-card border border-border shadow-sm p-6">
            <p className="eyebrow text-[0.58rem]">Mijn Account</p>
            <p className="mt-3 truncate font-display text-2xl text-foreground">{displayName(current)}</p>
            <p className="truncate text-xs text-muted-foreground">{current.email}</p>
            <nav className="mt-6 flex gap-1 overflow-x-auto border-t border-border pt-4 lg:flex-col" aria-label="Accountnavigatie">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: n.exact }}
                  className={cn(
                    "flex shrink-0 items-center gap-3 px-3 py-3 text-sm text-muted-foreground transition-colors hover:text-gold-dark",
                    "data-[status=active]:bg-accent data-[status=active]:text-gold",
                  )}
                >
                  <n.icon className="size-4" strokeWidth={1.4} aria-hidden />
                  {n.label}
                </Link>
              ))}
              <button onClick={signOut} className="flex shrink-0 items-center gap-3 px-3 py-3 text-left text-sm text-muted-foreground transition-colors hover:text-destructive">
                <LogOut className="size-4" strokeWidth={1.4} aria-hidden />
                Uitloggen
              </button>
            </nav>
          </div>
        </aside>
        <section className="min-w-0">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
