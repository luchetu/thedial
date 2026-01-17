"use client";

import { OrganizationMember } from "@/features/organizations/types";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useRemoveMember } from "@/features/organizations/hooks";
import { toast } from "sonner";
import { useUserRole } from "@/features/auth/hooks/useUserRole";

interface MemberActionsProps {
    member: OrganizationMember;
}

export function MemberActions({ member }: MemberActionsProps) {
    const { mutate: removeMember, isPending } = useRemoveMember();
    const { user, isOrgOwner, isOrgAdmin } = useUserRole();

    // Determine if current user can remove target member
    // Owner can remove anyone except themselves (though logic might vary)
    // Admin can remove members, but not other admins/owners

    // Self-removal (Leave Org) could be handled here too, but let's separate for now.
    // Prevent removing yourself via this menu for safety?
    const isSelf = user?.id === member.user_id;
    if (isSelf) return null;

    const canRemove = (() => {
        if (isOrgOwner) return true;
        if (isOrgAdmin && member.role === "member") return true;
        return false;
    })();

    if (!canRemove) return null;

    const handleRemove = () => {
        if (confirm(`Are you sure you want to remove ${member.name || member.email}?`)) {
            removeMember({ orgId: member.organization_id, userId: member.user_id }, {
                onSuccess: () => toast.success("Member removed"),
                onError: () => toast.error("Failed to remove member"),
            });
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled>Edit Role (Coming Soon)</DropdownMenuItem>
                <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={handleRemove}
                    disabled={isPending}
                >
                    Remove member
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
