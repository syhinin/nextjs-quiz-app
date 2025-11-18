"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Session } from "next-auth";

import { UserAccountNav } from "@/components/UserAccountNav";

interface NavbarAuthProps {
  session: Session | null;
}

export const NavbarAuth = ({ session }: NavbarAuthProps) => {
  const pathname = usePathname();

  if (session?.user) {
    return <UserAccountNav user={session.user} />;
  }

  return (
    pathname !== "/register" &&
    pathname !== "/login" && (
      <Link
        href="/login"
        className="rounded-lg bg-neutral-900 px-4 py-1 font-semibold text-white hover:bg-neutral-700 transition"
      >
        Sign In
      </Link>
    )
  );
};
