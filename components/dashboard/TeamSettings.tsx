"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Mail } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import { useUserRole } from "@/features/auth/hooks/useUserRole"
import { toast } from "sonner"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { MembersTable } from "@/features/organizations/components/MembersTable"
import { InvitesTable } from "@/features/organizations/components/InvitesTable"
import { useMyOrganization, useOrganizationMembers, useInviteMember, useOrganizationInvites } from "@/features/organizations/hooks"

export function TeamSettings() {
    const { isOrgAdmin } = useUserRole()
    const { data: org, isLoading: isOrgLoading, error: orgError } = useMyOrganization()
    const { data: members, isLoading: isMembersLoading } = useOrganizationMembers(org?.id)
    const { data: invites, isLoading: isInvitesLoading } = useOrganizationInvites(org?.id)
    const { mutate: inviteMember, isPending: isInviting } = useInviteMember()

    const [inviteEmail, setInviteEmail] = useState("")
    const [isInviteOpen, setIsInviteOpen] = useState(false)
    const [inviteRole, setInviteRole] = useState("member")

    // ... (keep handleInvite) ...
    const handleInvite = () => {
        if (!org || !inviteEmail) return

        inviteMember({ orgId: org.id, email: inviteEmail, role: inviteRole }, {
            onSuccess: () => {
                toast.success("Invitation sent successfully")
                setInviteEmail("")
                setIsInviteOpen(false)
            },
            onError: (error) => {
                toast.error("Failed to send invitation. Please try again.")
                console.error(error)
            }
        })
    }

    if (isOrgLoading) {
        // We handle loading in the table, but if we need org details for the header...
        // Actually, we can return null here to let the component render with loading state
        // but the table handles it.
    }

    if (orgError) {
        return (
            <Card>
                <CardContent className="p-8 text-center text-destructive">
                    <p>Error loading organization: {orgError.message}</p>
                    <p className="text-sm text-muted-foreground mt-2">Please check your connection and try again.</p>
                </CardContent>
            </Card>
        )
    }

    if (!org && !isOrgLoading) {
        return (
            <Card>
                <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">No organization found for this user.</p>
                    <p className="text-xs text-muted-foreground mt-2">Are you logged in as the correct user?</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
                <div className="space-y-1">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        Team Members
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Manage who has access to your workspace
                        {org ? ` (${org.seat_count} / ${org.seat_limit} seats used)` : " (Loading...)"}
                    </p>
                </div>
                {isOrgAdmin && (
                    <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
                        <DialogTrigger asChild>
                            <Button className="gap-2" disabled={isOrgLoading || !org}>
                                <Plus className="h-4 w-4" />
                                Invite Member
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Invite new member</DialogTitle>
                                <DialogDescription>
                                    Send an invitation email to add a new user to {org?.name}.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label>Email address</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="colleague@company.com"
                                            type="email"
                                            className="pl-9"
                                            value={inviteEmail}
                                            onChange={(e) => setInviteEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Role</Label>
                                    <Select value={inviteRole} onValueChange={setInviteRole}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="member">Member</SelectItem>
                                            <SelectItem value="admin">Admin</SelectItem>
                                            <SelectItem value="owner">Owner</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsInviteOpen(false)}>Cancel</Button>
                                <Button onClick={handleInvite} disabled={!inviteEmail || isInviting}>
                                    {isInviting ? "Sending..." : "Send Invitation"}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            <MembersTable
                data={members || []}
                isLoading={isOrgLoading || isMembersLoading}
            />

            {/* Pending Invites Section */}
            {invites && invites.length > 0 && (
                <div className="space-y-4 pt-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        Pending Invitations
                    </h3>
                    <InvitesTable
                        data={invites}
                        orgId={org?.id || ""}
                    />
                </div>
            )}
        </div>
    )
}
