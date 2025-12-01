"use client";

import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export function SignOutButton() {
  const router = useRouter();

  const handleClick = async () => {
    await signOut({ redirect: false });
    router.refresh();
  };

  return (
    <button
      onClick={handleClick}
      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300"
    >
      Sign out
    </button>
  );
}
