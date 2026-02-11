import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Area Analytics", href: "/areas" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Builder Portal", href: "/builder" },
  { label: "Admin", href: "/admin" }
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="px-6 py-5 md:px-10">
        <div className="glass-panel rounded-3xl px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-[var(--ink-950)] text-white flex items-center justify-center text-lg font-semibold">
                PS
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[var(--ink-500)]">PropSense</p>
                <p className="text-xl font-semibold">Ahmedabad Intelligence</p>
              </div>
            </div>
            <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-[var(--ink-500)] hover:text-[var(--ink-950)]">
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="rounded-full bg-[var(--ink-950)] px-4 py-2 text-white"
              >
                Sign In
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="px-6 pb-16 md:px-10">{children}</main>
    </div>
  );
}
