import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isConfigured, supabaseKey, supabaseUrl } from "@/lib/supabase/env";

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPrivate = /^\/(dashboard|onboarding)(\/|$)/.test(path);
  let response = NextResponse.next({ request });
  const go = (to: string) => {
    const redirect = NextResponse.redirect(new URL(to, request.url));
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  };
  const signIn = `/sign-in?next=${encodeURIComponent(path)}`;
  if (!isConfigured) return isPrivate ? go(signIn) : response;

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(list, headers) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  if (isPrivate) {
    const { data } = await supabase.auth.getClaims();
    if (!data?.claims) return go(signIn);
  } else if (path === "/sign-in" || path === "/register") {
    const { data } = await supabase.auth.getUser();
    if (data.user) return go("/dashboard");
  }
  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/onboarding", "/sign-in", "/register", "/reset-password", "/auth/:path*"],
};
