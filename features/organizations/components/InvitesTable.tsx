"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { OrganizationInvite } from "@/features/organizations/types";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

interface InvitesTableProps {
    data: OrganizationInvite[];
    orgId: string;
}

export function InvitesTable({ data, orgId }: InvitesTableProps) {
    const queryClient = useQueryClient();

    const revokeMutation = useMutation({
        mutationFn: async (inviteId: string) => {
            const res = await fetch(`/api/organizations/${orgId}/invites/${inviteId}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Failed to revoke invite");
        },
        onSuccess: () => {
            toast.success("Invite revoked");
            queryClient.invalidateQueries({ queryKey: ["organization-invites", orgId] });
        },
        onError: () => {
            toast.error("Failed to revoke invite");
        },
    });

    if (!data.length) return null;

    return (
        <div className="rounded-md border">
            <table className="w-full text-sm">
                <thead className="border-b bg-muted/50">
                    <tr className="text-left">
                        <th className="p-3 font-medium text-muted-foreground">Email</th>
                        <th className="p-3 font-medium text-muted-foreground">Role</th>
                        <th className="p-3 font-medium text-muted-foreground">Status</th>
                        <th className="p-3 font-medium text-muted-foreground">Sent</th>
                        <th className="p-3 font-medium text-muted-foreground"></th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((invite) => (
                        <tr key={invite.id} className="border-b last:border-0 hover:bg-muted/5">
                            <td className="p-3">{invite.email}</td>
                            <td className="p-3 capitalize">{invite.role}</td>
                            <td className="p-3">
                                <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                    {invite.status}
                                </span>
                            </td>
                            <td className="p-3 text-muted-foreground">
                                {formatDistanceToNow(new Date(invite.created_at), { addSuffix: true })}
                            </td>
                            <td className="p-3 text-right">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                    onClick={() => revokeMutation.mutate(invite.id)}
                                    disabled={revokeMutation.isPending}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
