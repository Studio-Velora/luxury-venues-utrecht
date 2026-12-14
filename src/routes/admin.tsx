import { createFileRoute, Link, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, CalendarDays, FileSignature, MessageSquare, LogOut } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { getSupabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const ADMIN_EMAILS = ["info@luxuryvenues.nl", "tarik_karramass@icloud.com"];

export const Route = createFileRoute("/admin")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await getSupabase().auth.getUser();
    if (!data.user) throw redirect({ to: "/login", search: { redirect: location.href } });
    if (!ADMIN_EMAILS.includes(data.user.email ?? "")) throw redirect({ to: "/" });
    return { user: data.user };
  },
  head: () => ({
    meta: [
      { title: "Admin | Luxury Venues Utrecht" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Overzicht", icon: LayoutDashboard, exact: true },
  { to: "/admin/boekingen", label: "Boekingen", icon: CalendarDays, exact: false },
  { to: "/admin/contracten", label: "Contracten", icon: FileSignature, exact: false },
  { to: "/admin/tickets", label: "Berichten", icon: MessageSquare, exact: false },
] as const;

function AdminLayout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function logout() {
    await getSupabase().auth.signOut();
    qc.clear();
    navigate({ to: "/" });
  }

  return (
    <div className="flex min-h-svh bg-background">
      {/* Sidebar */}
      <aside className="sticky top-0 h-screen w-64 shrink-0 border-r border-border-gold/40 bg-cream flex flex-col">
        <div className="p-8 pb-6 border-b border-border">
          <p className="font-display text-2xl text-gold">Admin</p>
          <p className="eyebrow mt-1 text-[0.58rem] text-muted-foreground">Luxury Venues Utrecht</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV.map(({ to, label, icon: Icon, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-300 rounded-sm",
                "text-muted-foreground hover:text-foreground hover:bg-background",
              )}
              activeProps={{ className: "text-gold bg-background border border-border-gold/40" }}
            >
              <Icon className="size-4" strokeWidth={1.5} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-3 px-4 truncate">{user?.email}</p>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 px-4 py-3 text-sm text-muted-foreground hover:text-destructive transition-colors rounded-sm"
          >
            <LogOut className="size-4" strokeWidth={1.5} />
            Uitloggen
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-10 max-w-6xl">
        <Outlet />
      </main>
    </div>
  );
}
