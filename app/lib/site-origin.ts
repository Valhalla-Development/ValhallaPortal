export function siteOrigin(): string | null {
    const redirect = process.env.DISCORD_REDIRECT_URI;
    if (!(redirect && URL.canParse(redirect))) {
        return null;
    }
    const url = new URL(redirect);
    return url.protocol === "http:" || url.protocol === "https:" ? url.origin : null;
}
