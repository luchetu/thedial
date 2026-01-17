"use client";

import { http } from "@/lib/http/client";

export type PublicInviteDetails = {
    email: string;
    role: string;
    organization_name: string;
}

export const invitesApi = {
    getPublicInvite: async (token: string): Promise<PublicInviteDetails> => {
        // Use full URL or proxy? Since backend is separate, we need to correct path.
        // Assuming http client handles base URL.
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}/invites/${token}`);
        if (!res.ok) {
            throw new Error("Invite not found");
        }
        return res.json();
    },

    acceptInvite: async (token: string): Promise<any> => {
        return http("/invites/accept", {
            method: "POST",
            body: JSON.stringify({ token }),
        });
    }
}
