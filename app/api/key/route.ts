import { NextResponse } from "next/server";
import { issueKey, readKey } from "../../lib/api-keys";
import { log } from "../../lib/console";
import { readSession } from "../../lib/session";

/** Keep account details and API keys out of browser and shared caches. */
function keyResponse(body: object, status = 200): NextResponse {
    return NextResponse.json(body, {
        headers: { "Cache-Control": "private, no-store" },
        status,
    });
}

export async function GET(): Promise<NextResponse> {
    const session = await readSession();
    if (!session) {
        return keyResponse({ message: "Unauthorized" }, 401);
    }

    try {
        const issued = await readKey(session.discordId);
        return keyResponse({
            hint: issued?.hint ?? null,
            key: issued?.key || null,
            username: session.username,
        });
    } catch (error) {
        log.error("API key read failed", error);
        return keyResponse({ message: "Internal server error" }, 500);
    }
}

export async function POST(): Promise<NextResponse> {
    const session = await readSession();
    if (!session) {
        return keyResponse({ message: "Unauthorized" }, 401);
    }

    try {
        const issued = await issueKey(session.discordId);
        return keyResponse({
            hint: issued.hint,
            key: issued.key,
            username: session.username,
        });
    } catch (error) {
        log.error("API key rotate failed", error);
        return keyResponse({ message: "Internal server error" }, 500);
    }
}
