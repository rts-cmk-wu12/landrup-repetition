import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default async function middleware(request) {
	const cookieStore = await cookies();

	if (!cookieStore.has("ld_token")) return NextResponse.redirect(new URL("/login", request.url));

	if (request.nextUrl.pathname === "/kalender/deltagerliste") {
		if (cookieStore.get("ld_role").value !== "instructor") return NextResponse.redirect(new URL("/kalender", request.url));
	}
}

export const config = {
	matcher: ["/kalender/:path*"]
};
