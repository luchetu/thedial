"use client";

import { PageHeader } from "@/components/ui/page-header";
import { SidebarInset } from "@/components/ui/sidebar";
import { TeamSettings } from "@/components/dashboard/TeamSettings";

export default function TeamSettingsPage() {
    return (
        <SidebarInset>
            <PageHeader
                title="Team Management"
                subtitle="Invite and manage your team members"
            />
            <div className="flex-1 overflow-auto bg-muted/30 p-6">
                <div className="max-w-6xl mx-auto">
                    {/* We use TeamSettings but we might want to hide the Org Profile part if they hate it, 
               but for now reusing the component is safest. */}
                    <TeamSettings />
                </div>
            </div>
        </SidebarInset>
    );
}
