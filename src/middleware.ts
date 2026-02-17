// src/middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { routerPage } from "./lib/routerPage";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // console.log("TOKEN", token);
    // console.log("PATH", pathname);

    // Abaikan route internal (opsional, untuk bersihkan log)
    if (pathname.startsWith("/.well-known")) {
      return NextResponse.next();
    }

    const isAuthPage = pathname.startsWith("/auth");
    const isUserLoggedIn = !!token;

    // 🔒 Jika user SUDAH login, tapi coba akses halaman auth → redirect ke dashboard
    if (isUserLoggedIn && isAuthPage) {
      return NextResponse.redirect(
        new URL(routerPage.dashboardSummary, req.url)
      );
    }

    return NextResponse.next();
  },
  {
    // Izinkan semua route masuk ke middleware logic
    callbacks: {
      authorized: () => true,
    },
    pages: {
      signIn: "/auth/signin",
    },
  }
);

// ⚙️ Matcher: jalankan middleware di semua halaman HTML (kecuali asset statis)
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
