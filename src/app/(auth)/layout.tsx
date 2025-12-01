import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f6f2ff] via-white to-[#e9f1ff]">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-12">
        {children}
      </div>
    </div>
  );
}
