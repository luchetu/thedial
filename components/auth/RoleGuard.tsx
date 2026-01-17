"use client";

import { useUserRole } from "@/features/auth/hooks/useUserRole";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

interface RoleGuardProps {
    children: React.ReactNode;
    /**
     * Minimum required organization role.
     * Hierarchy: owner > admin > member
     */
    minOrgRole?: "owner" | "admin" | "member";
    /**
     * If true, requires system-level super_admin role.
     */
    requireSuperAdmin?: boolean;
    /**
     * Component to render if access is denied.
     * If not provided, will redirect to fallbackPath or return null.
     */
    fallback?: React.ReactNode;
    /**
     * Path to redirect to if access is denied.
     * Default: "/dashboard"
     */
    redirectTo?: string;
}

const ORG_ROLE_WEIGHTS = {
    member: 1,
    admin: 2,
    owner: 3,
};

export function RoleGuard({
    children,
    minOrgRole,
    requireSuperAdmin,
    fallback,
    redirectTo = "/dashboard",
}: RoleGuardProps) {
    const { user, isLoading, isSuperAdmin, orgRole } = useUserRole();
    const router = useRouter();

    const checkAccess = () => {
        if (requireSuperAdmin && !isSuperAdmin) return false;

        if (minOrgRole) {
            if (!orgRole) return false; // No org role means no access if minOrgRole is set

            const userWeight = ORG_ROLE_WEIGHTS[orgRole as keyof typeof ORG_ROLE_WEIGHTS] || 0;
            const requiredWeight = ORG_ROLE_WEIGHTS[minOrgRole];

            if (userWeight < requiredWeight) return false;
        }

        return true;
    };

    const hasAccess = checkAccess();

    useEffect(() => {
        if (!isLoading && !hasAccess && !fallback) {
            // Only redirect if no fallback UI is provided
            toast.error("You do not have permission to access this page");
            router.push(redirectTo);
        }
    }, [isLoading, hasAccess, fallback, router, redirectTo]);

    if (isLoading) {
        return null; // Or a loading spinner
    }

    if (!hasAccess) {
        return fallback || null;
    }

    return <>{children}</>;
}
