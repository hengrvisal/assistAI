import Link from "next/link";
import { redirect } from "next/navigation";

import { env } from "~/env";
import { auth } from "~/server/auth";

import { LoginForm } from "./login-form";

export const metadata = {
  title: "Sign in | AssistAI",
};

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const googleEnabled = Boolean(env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET);

  return (
    <div className="w-full max-w-xl rounded-3xl bg-white/90 p-10 shadow-2xl backdrop-blur">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#a855f7] to-[#3b82f6] text-white shadow-lg">
          <span className="text-lg font-semibold">AI</span>
        </div>
        <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
        <p className="text-sm text-slate-500">
          Sign in to access your dashboard and schedule.
        </p>
      </div>
      <LoginForm allowGoogle={googleEnabled} />
      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-purple-600 hover:text-purple-500"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
