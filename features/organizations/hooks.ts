import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { organizationsApi } from "./api"

export const organizationKeys = {
    all: ["organizations"] as const,
    my: () => [...organizationKeys.all, "my"] as const,
    detail: (id: string) => [...organizationKeys.all, id] as const,
    members: (id: string) => [...organizationKeys.detail(id), "members"] as const,
    invites: (id: string) => [...organizationKeys.detail(id), "invites"] as const,
}

export function useMyOrganization() {
    return useQuery({
        queryKey: organizationKeys.my(),
        queryFn: () => organizationsApi.getMyOrganization(),
        retry: false, // Don't retry if 404/401
    })
}

export function useOrganizationMembers(orgId: string | undefined) {
    return useQuery({
        queryKey: organizationKeys.members(orgId!),
        queryFn: () => organizationsApi.getMembers(orgId!),
        enabled: !!orgId,
    })
}

export function useOrganizationInvites(orgId: string | undefined) {
    return useQuery({
        queryKey: organizationKeys.invites(orgId!),
        queryFn: () => organizationsApi.getInvites(orgId!),
        enabled: !!orgId,
    })
}

export function useInviteMember() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ orgId, email, role }: { orgId: string, email: string, role?: string }) =>
            organizationsApi.inviteMember(orgId, email, role),
        onSuccess: (_, { orgId }) => {
            queryClient.invalidateQueries({ queryKey: organizationKeys.members(orgId) })
            queryClient.invalidateQueries({ queryKey: organizationKeys.invites(orgId) })
        }
    })
}

export function useRemoveMember() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ orgId, userId }: { orgId: string, userId: string }) =>
            organizationsApi.removeMember(orgId, userId),
        onSuccess: (_, { orgId }) => {
            queryClient.invalidateQueries({ queryKey: organizationKeys.members(orgId) })
        }
    })
}
