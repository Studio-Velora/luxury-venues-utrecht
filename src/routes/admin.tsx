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
    <div className="flex min-h-svh bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-56 shrink-0 border-r border-gold/20 bg-cream flex flex-col z-20">
        <div className="px-6 py-7 border-b border-border">
          <p className="font-display text-xl text-gold">Admin</p>
          <p className="eyebrow mt-1 text-[0.56rem] text-muted-foreground">Luxury Venues Utrecht</p>
        </div>
        <nav className="flex-1 py-4 space-y-0.5 px-3">
          {NAV.map(({ to, label, icon: Icon, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors duration-200",
                "text-muted-foreground hover:text-foreground hover:bg-background/60",
              )}
              activeProps={{ className: "!text-gold bg-background border-l-2 border-gold pl-[10px]" }}
            >
              <Icon className="size-4 shrink-0" strokeWidth={1.5} />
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

      {/* Content — offset voor vaste sidebar */}
      <main className="flex-1 ml-56 p-10 min-w-0 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
