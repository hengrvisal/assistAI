export { auth as middleware } from "~/server/auth";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/tasks/:path*",
    "/schedule/:path*",
    "/settings/:path*",
    "/onboarding",
  ],
};
