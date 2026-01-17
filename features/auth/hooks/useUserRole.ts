"use client";

import { useCurrentUser } from "./useCurrentUser";

export function useUserRole() {
    const { data: user, isLoading } = useCurrentUser();

    const isSuperAdmin = user?.role === "super_admin";
    const isOrgOwner = user?.orgRole === "owner";
    const isOrgAdmin = isOrgOwner || user?.orgRole === "admin";
    const isOrgMember = !!user?.organizationId;

    return {
        user,
        isLoading,
        isSuperAdmin,
        isOrgOwner,
        isOrgAdmin,
        isOrgMember,
        role: user?.role,
        orgRole: user?.orgRole,
    };
}
