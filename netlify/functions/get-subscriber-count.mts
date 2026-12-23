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
            throw new Error(
                `Error fetching list: ${response.status} ${response.statusText}`
            );
        }

        const data = await response.json();
        const subscriberCount = (data as EmailOctopusListResponse)?.counts?.[0]
            ?.subscribed;
        if (typeof subscriberCount !== "number") {
            throw new Error("No subscriber count in the EmailOctopus response");
        }

        return new Response(JSON.stringify({ subscriberCount }));
    } catch (e) {
        console.error("Error fetching subscriber count:", e);
        let errorMessage = "An unknown error occurred";
        if (e instanceof Error) {
            errorMessage = e.message;
        } else if (typeof e === "string") {
            errorMessage = e;
        }
        return new Response(JSON.stringify({ error: errorMessage }), {
            status: 500,
        });
    }
};
