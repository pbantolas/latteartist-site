import { getCollection } from "astro:content";

/** Launch day: set to true once the listing opens for everyone. Until then the production build fails. */
const LISTING_IS_PUBLIC = false;

export const googlePlayUrl =
    "https://play.google.com/store/apps/details?id=dev.pbantolas.latteartist";

if (import.meta.env.PROD) {
    const todo: string[] = [];
    if (!LISTING_IS_PUBLIC) {
        todo.push("Open the Google Play listing, then set LISTING_IS_PUBLIC to true in src/lib/google-play.ts.");
    }
    for (const { id, data } of await getCollection("releases")) {
        if (data.pubDate > new Date()) {
            todo.push(`Set the real pubDate in src/content/releases/${id}. It is in the future.`);
        }
    }
    if (todo.length > 0) {
        throw new Error(`Not ready to publish the Android launch:\n- ${todo.join("\n- ")}`);
    }
}
