import { NextResponse } from "next/server";
import { clearSessionCookie } from "../../../lib/session";

export function POST(): NextResponse {
    const response = new NextResponse(null, {
        headers: { Location: "/key" },
        status: 303,
    });
    clearSessionCookie(response);
    return response;
}
