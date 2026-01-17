"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { UserNav } from "@/components/dashboard/UserNav";

interface HeaderProps {
    className?: string;
}

export function Header({ className }: HeaderProps) {
    return (
        <header className={`flex h-14 shrink-0 items-center gap-2 px-4 ${className || ""}`}>
            <SidebarTrigger className="-ml-1" />
            <PageBreadcrumb />
            <div className="ml-auto flex items-center gap-2">
                <UserNav />
            </div>
        </header>
    );
}
