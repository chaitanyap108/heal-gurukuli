import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const HTML = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"/><meta name=\"robots\" content=\"noindex,nofollow\"/><title>Heal Gurukuli — Under Construction</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1rem;text-align:center;font-family:system-ui,sans-serif;background:#fff;color:#111827}h1{font-size:1.5rem;margin:0 0 .75rem}p{margin:0;color:#4b5563}</style></head><body><h1>Heal Gurukuli</h1><p>Official site currently under construction. Please check back later.</p></body></html>";

export function middleware(req: NextRequest) {
  const p = req.nextUrl.pathname;
  if (p.startsWith("/admin") || p.startsWith("/api") || p.startsWith("/_next") || p === "/favicon.ico" || /\.(png|jpe?g|gif|svg|webp|ico|css|js|woff2?|ttf|json|txt|xml)$/i.test(p)) {
    return NextResponse.next();
  }
  return new NextResponse(HTML, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
