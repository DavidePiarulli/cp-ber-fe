"use client";

import Link from "next/link";
import { clearToken, getToken } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const authed = !!getToken();

  function logout() {
    clearToken();
    router.push("/login");
  }

  return (
    <div className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold">Central Park Berlin</Link>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/customer/bookings" className={pathname?.includes("/customer") ? "font-semibold" : ""}>Customer</Link>
          <Link href="/admin" className={pathname === "/admin" ? "font-semibold" : ""}>Admin</Link>
          <Link href="/ops" className={pathname === "/ops" ? "font-semibold" : ""}>Ops</Link>
          {authed ? (
            <button onClick={logout} className="rounded-xl border px-3 py-1">Logout</button>
          ) : (
            <Link href="/login" className="rounded-xl border px-3 py-1">Login</Link>
          )}
        </div>
      </div>
    </div>
  );
}