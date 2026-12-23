import type { Context } from "@netlify/functions";

interface EmailOctopusCount {
    subscribed?: number;
    pending?: number;
    unsubscribed?: number;
}

interface EmailOctopusListResponse {
    id?: string;
    name?: string;
    double_opt_in?: boolean;
    fields?: Array<unknown>; // Define further if needed
    tags?: Array<string>;
    counts?: Array<EmailOctopusCount>;
    created_at?: string;
    last_updated_at?: string;
}

export default async (req: Request, context: Context) => {
    const API_KEY = Netlify.env.get("EMAILOCTOPUS_API_KEY");
    const LIST_ID = Netlify.env.get("EMAILOCTOPUS_LIST_ID");

    const API_URL = `https://api.emailoctopus.com/lists/${LIST_ID}`;

    try {
        const response = await fetch(API_URL, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            console.error("EmailOctopus answered with status", response.status);
            return countUnavailable();
        }

        const data = await response.json();
        const subscriberCount = (data as EmailOctopusListResponse)?.counts?.[0]
            ?.subscribed;
        if (typeof subscriberCount !== "number") {
            console.error("No subscriber count in the EmailOctopus response");
            return countUnavailable();
        }

        return new Response(JSON.stringify({ subscriberCount }));
    } catch (e) {
        // Not the message: for a malformed key it can contain the key.
        console.error(
            "EmailOctopus request failed:",
            e instanceof Error ? e.name : "unknown error"
        );
        return countUnavailable();
    }
};

function countUnavailable() {
    return new Response(
        JSON.stringify({ error: "Subscriber count unavailable" }),
        { status: 500 }
    );
}
