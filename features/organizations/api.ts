import { http } from "@/lib/http/client"
import { Organization, OrganizationMember, OrganizationInvite } from "./types"

export const organizationsApi = {
    getMyOrganization: async (): Promise<Organization> => {
        return http<Organization>("/organizations/my")
    },

    getOrganization: async (id: string): Promise<Organization> => {
        return http<Organization>(`/organizations/${id}`)
    },

    getMembers: async (orgId: string): Promise<OrganizationMember[]> => {
        return http<OrganizationMember[]>(`/organizations/${orgId}/members`)
    },

    inviteMember: async (orgId: string, email: string, role: string = "member"): Promise<{ status: string }> => {
        return http<{ status: string }>(`/organizations/${orgId}/members`, {
            method: "POST",
            body: JSON.stringify({ email, role }),
        })
    },

    getInvites: async (orgId: string): Promise<OrganizationInvite[]> => {
        return http<OrganizationInvite[]>(`/organizations/${orgId}/invites`)
    },

    removeMember: async (orgId: string, userId: string): Promise<void> => {
        return http<void>(`/organizations/${orgId}/members/${userId}`, {
            method: "DELETE",
        })
    },
}
