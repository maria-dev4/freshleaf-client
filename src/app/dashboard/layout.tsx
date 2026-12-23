"use client";

import { ReactNode, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LuUserRound } from "react-icons/lu";
import { useAuth } from "@/context/AuthContext";
import { dashboardLinks, roleLabels } from "@/lib/dashboardLinks";
import { dashboardPath } from "@/lib/utils";

const roles = ["customer", "manager", "admin"];

function DashboardSkeleton() {
  return (
    <div className="grid gap-6 px-4 py-8 lg:grid-cols-[16rem_1fr] lg:px-8">
      <div className="skeleton hidden h-80 lg:block" />
      <div className="space-y-4">
        <div className="skeleton h-12 w-64" />
        <div className="skeleton h-64" />
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const section = pathname.split("/")[2];
  const validRole = Boolean(user && roles.includes(user.role));
  const wrongRole = Boolean(
    user && validRole && roles.includes(section) && section !== user.role,
  );

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    } else if (wrongRole) {
      router.replace(dashboardPath(user.role));
    }
  }, [loading, user, wrongRole, pathname, router]);

  if (loading || !user || wrongRole) {
    return <DashboardSkeleton />;
  }

  if (!validRole) {
    return (
      <section className="page-container flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold">
          We could not recognise your account type
        </h1>
        <p className="mt-3 max-w-md text-ink/80">
          Your account role is "{String(user.role ?? "missing")}", which this
          site does not support. Please logout and login again, or contact
          support.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={async () => {
              await logout();
              router.push("/login");
            }}
            className="btn-primary"
          >
            Logout
          </button>
          <Link href="/" className="btn-outline">
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  const links = dashboardLinks[user.role] ?? [];
  const isActive = (href: string) =>
    href === dashboardPath(user.role)
      ? pathname === href
      : pathname.startsWith(href);

  return (
    <div className="w-full px-4 py-6 lg:grid lg:grid-cols-[16rem_1fr] lg:gap-8 lg:px-8 lg:py-8">
      <aside className="mb-6 lg:mb-0">
        <div className="lg:sticky lg:top-24">
          <div className="hidden items-center gap-3 rounded-3xl border border-primary/40 bg-white p-4 lg:flex">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-mint text-leaf">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <LuUserRound size={22} />
              )}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{user.name}</p>
              <p className="text-xs text-ink/75">{roleLabels[user.role]}</p>
            </div>
          </div>

          <nav
            aria-label="Dashboard menu"
            className="flex gap-2 overflow-x-auto rounded-3xl border border-primary/40 bg-white p-2 lg:mt-4 lg:flex-col lg:overflow-visible lg:p-3"
          >
            {links.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-primary text-ink shadow-sm"
                      : "text-ink/80 hover:bg-mint hover:text-leaf"
                  }`}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
