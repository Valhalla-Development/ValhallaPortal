import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { discordAuthUrl } from "../../../lib/discord-oauth";
import { attachOauthState, authConfigured } from "../../../lib/session";

export function GET(): NextResponse {
    if (!authConfigured()) {
        return new NextResponse(null, { headers: { Location: "/key?error=config" }, status: 303 });
    }

    const state = randomBytes(16).toString("base64url");
    const response = NextResponse.redirect(discordAuthUrl(state));
    attachOauthState(response, state);
    return response;
}
