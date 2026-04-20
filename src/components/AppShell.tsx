"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/agent", label: "Agent" },
    { href: "/tracker", label: "Tracker" },
    { href: "/entretien", label: "Entretien" },
    { href: "/analytics", label: "Analytics" },
    { href: "/profil", label: "Profil" },
    { href: "/premium", label: "Premium" },
  ];

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  }

  return (
    <div className="min-h-screen bg-[#F8F7FF]">
      <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <Link href="/dashboard">
            <Image
              src="/logo.svg"
              alt="Stepwise"
              width={150}
              height={42}
              loading="eager"
              style={{ height: "auto" }}
            />
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm text-gray-600",
                  pathname === link.href && "bg-violet-100 text-violet-700",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="ghost" onClick={logout}>Déconnexion</Button>
          </nav>
          <button className="rounded-lg border px-3 py-2 md:hidden" onClick={() => setOpen((v) => !v)}>☰</button>
        </div>
        {open && (
          <div className="border-t bg-white p-3 md:hidden">
            <div className="grid gap-2">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="rounded-lg px-3 py-2" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Button variant="ghost" onClick={logout}>Déconnexion</Button>
            </div>
          </div>
        )}
      </header>
      <main className="mx-auto max-w-7xl p-6">{children}</main>
    </div>
  );
}
