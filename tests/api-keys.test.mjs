import { beforeEach, expect, mock, test } from "bun:test";

// A single in-memory account models Mongo's atomic insert and explicit replacement.
let stored;
let failRead;
let writes;
const account = {
    findOne() {
        if (failRead) {
            throw new Error("Read unavailable");
        }
        return stored;
    },
    findOneAndUpdate(filter, update, options) {
        expect(options.upsert).toBe(true);
        expect(options.returnDocument).toBe("after");
        writes += 1;
        if (update.$setOnInsert) {
            stored ??= update.$setOnInsert;
        } else {
            stored = update;
        }
        expect(stored.discordId).toBe(filter.discordId);
        return stored;
    },
};
mock.module("../app/lib/mongo", () => ({ connectMongo: mock() }));
mock.module("mongoose", () => ({ model: mock(), models: { ApiKey: account }, Schema: class {} }));
const { getOrCreateKey, issueKey, readKey } = await import("../app/lib/api-keys");

beforeEach(() => {
    process.env.SESSION_SECRET = "test-only".repeat(4);
    stored = null;
    failRead = false;
    writes = 0;
});

test("concurrent first visits keep the winning key until explicit rotation", async () => {
    const [first, second] = await Promise.all([getOrCreateKey("1"), getOrCreateKey("1")]);
    expect(first.key.length).toBeGreaterThan(4);
    expect(first.key === second.key).toBe(true);
    expect((await readKey("1")).key === first.key).toBe(true);
    expect((await issueKey("1")).key !== first.key).toBe(true);
});

test("an unreadable existing key preserves the hint and never writes", async () => {
    stored = { discordId: "1", hint: "hint", wrapped: "unavailable" };
    expect(await getOrCreateKey("1")).toEqual({ hint: "hint", key: "" });
    expect(writes).toBe(0);
});

test("a database error is never treated as an absent key", async () => {
    failRead = true;
    await expect(getOrCreateKey("1")).rejects.toThrow("Read unavailable");
    expect(writes).toBe(0);
});
