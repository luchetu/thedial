"use client";

import { createColumnHelper } from "@/components/ui/data-table";
import { OrganizationMember } from "@/features/organizations/types";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Shield, User, CheckCircle2 } from "lucide-react";
import { type ColumnDef } from "@tanstack/react-table";
import { MemberActions } from "./MemberActions";

const columnHelper = createColumnHelper<OrganizationMember>();

export const columns: ColumnDef<OrganizationMember, any>[] = [
    columnHelper.accessor("name", {
        header: "User",
        cell: (info) => {
            const member = info.row.original;
            const initials = member.name ? member.name.substring(0, 2).toUpperCase() : (member.email ? member.email.substring(0, 2).toUpperCase() : "??");
            return (
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {initials}
                    </div>
                    <div>
                        <p className="font-medium text-sm leading-none">{member.name || "Pending..."}</p>
                        <p className="text-muted-foreground text-xs mt-1">{member.email}</p>
                    </div>
                </div>
            )
        },
    }),
    columnHelper.accessor("role", {
        header: "Role",
        cell: (info) => {
            const role = info.getValue();
            return (
                <div className="flex items-center gap-2">
                    {role === "owner" && <Shield className="h-3.5 w-3.5 text-amber-500" />}
                    <span className="capitalize">{role}</span>
                </div>
            )
        },
    }),
    columnHelper.display({
        id: "status",
        header: "Status",
        cell: () => (
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Active
            </Badge>
        )
    }),
    columnHelper.display({
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: (info) => {
            return (
                <div className="text-right">
                    <MemberActions member={info.row.original} />
                </div>
            );
        },
    }),
];
