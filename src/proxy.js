import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt"; 

export async function proxy(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Si no hay token y el acceso no es al login, redirigimos al login
  if (!token && !req.nextUrl.pathname.startsWith("/auth/login")) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"], // Rutas protegidas
};