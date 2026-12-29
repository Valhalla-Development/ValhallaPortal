import { afterEach, beforeEach, expect, mock, setSystemTime, test } from "bun:test";

const store = new Map();
mock.module("next/headers", () => ({ cookies: () => store }));
const { attachSession, authConfigured, readSession } = await import("../app/lib/session");
const { fetchDiscordUser } = await import("../app/lib/discord-oauth");
const originalFetch = globalThis.fetch;
const config = {
    DISCORD_CLIENT_ID: "local",
    DISCORD_CLIENT_SECRET: "test-only",
    DISCORD_REDIRECT_URI: "http://localhost:3000/api/auth/callback",
    MongoUri: "unused",
    SESSION_SECRET: "test-only".repeat(4),
};

beforeEach(() => {
    Object.assign(process.env, config);
    store.clear();
});

afterEach(() => {
    globalThis.fetch = originalFetch;
    setSystemTime();
});

test("the server expires a session even when the browser retains its cookie", async () => {
    const cookies = {
        set(name, value, options) {
            expect(options.httpOnly).toBe(true);
            store.set(name, { value });
        },
    };
    const profile = { avatar: null, discordId: "123", username: "viewer" };
    attachSession({ cookies }, profile);
    expect(await readSession()).toEqual(profile);
    setSystemTime(Date.now() + 7 * 86_400_000);
    expect(await readSession()).toBeNull();
});

test("sign-in requires a database and a valid web callback", () => {
    expect(authConfigured()).toBe(true);
    process.env.DISCORD_REDIRECT_URI = "malformed";
    expect(authConfigured()).toBe(false);
    process.env.DISCORD_REDIRECT_URI = config.DISCORD_REDIRECT_URI;
    process.env.MongoUri = "";
    expect(authConfigured()).toBe(false);
});

test("an incomplete Discord response cannot select an account", async () => {
    globalThis.fetch = () => Promise.resolve(Response.json({ username: "viewer" }));
    await expect(fetchDiscordUser("dummy")).rejects.toThrow("incomplete profile");
});
