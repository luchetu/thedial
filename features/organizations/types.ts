export type Organization = {
    id: string
    name: string
    slug: string
    plan_tier: "free" | "pro" | "business" | "enterprise"
    billing_email: string
    billing_customer_id?: string
    billing_provider: string
    seat_limit: number
    seat_count: number
    created_at: string
    updated_at: string
}

export type OrganizationMember = {
    user_id: string
    organization_id: string
    role: "owner" | "admin" | "member"
    name?: string
    email?: string
}

export type OrganizationInvite = {
    id: string
    organization_id: string
    email: string
    role: "owner" | "admin" | "member"
    status: "pending" | "accepted" | "expired"
    expires_at: string
    created_at: string
}
