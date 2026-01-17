"use client";

import { DataTable } from "@/components/ui/data-table";
import { columns } from "./columns";
import { OrganizationMember } from "@/features/organizations/types";

interface MembersTableProps {
    data: OrganizationMember[];
    isLoading?: boolean;
}

export function MembersTable({ data, isLoading }: MembersTableProps) {
    return (
        <DataTable
            columns={columns}
            data={data}
            isLoading={isLoading}
            emptyMessage="No team members found."
        />
    );
}
