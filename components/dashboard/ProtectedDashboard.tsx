"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AskAIAssistant } from "@/components/features/ai/AskAIAssistant"
import { AuthGuard } from "@/components/auth/AuthGuard"
import { Header } from "@/components/dashboard/Header"

export function ProtectedDashboard({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <Header />
          <div className="flex-1 flex flex-col h-full w-full">
            {children}
          </div>
        </SidebarInset>
        <AskAIAssistant />
      </SidebarProvider>
    </AuthGuard>
  )
}

