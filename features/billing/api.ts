import { http } from "@/lib/http/client";

export interface Wallet {
    user_id: string; // Deprecated, will be generic owner_id
    owner_id?: string;
    owner_type?: string;
    balance_credits: number;
    currency: string;
    auto_recharge_enabled?: boolean;
    auto_recharge_threshold?: number;
    auto_recharge_amount?: number;
}

export interface LedgerEntry {
    id: string;
    wallet_id: string;
    amount: number;
    event_type: string;
    reference_id?: string;
    meta?: Record<string, unknown>;
    created_at: string;
}

export interface UpdateAutoRechargeRequest {
    enabled: boolean;
    threshold: number; // Cents
    amount: number;    // Cents
}

export const getMyWallet = async (): Promise<Wallet> => {
    return http<Wallet>("/billing/wallet");
};

export const getOrganizationWallet = async (id: string): Promise<Wallet> => {
    return http<Wallet>(`/organizations/${id}/wallet`);
};

export const updateAutoRecharge = async (data: UpdateAutoRechargeRequest): Promise<void> => {
    return http<void>("/billing/wallet/auto-recharge", {
        method: "PUT",
        body: JSON.stringify(data),
    });
};

export const getMyLedger = async (limit = 50, offset = 0): Promise<LedgerEntry[]> => {
    return http<LedgerEntry[]>(`/billing/ledger?limit=${limit}&offset=${offset}`);
};

export const createCheckoutSession = async (productId: string, organizationId?: string): Promise<{ url: string }> => {
    return http<{ url: string }>("/billing/checkout", {
        method: "POST",
        body: JSON.stringify({
            product_id: productId,
            organization_id: organizationId
        }),
    });
};
