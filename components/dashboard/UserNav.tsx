"use client"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser"
import { useLogout } from "@/features/auth/hooks/useLogout"
import { LogOut, ChevronDown } from "lucide-react"

export function UserNav() {
    const { data: user } = useCurrentUser()
    const logoutMutation = useLogout()

    const handleLogout = () => {
        logoutMutation.mutate()
    }

    // Initial for avatar
    const initial = user?.fullName?.substring(0, 1).toUpperCase() || "U"

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="relative h-10 w-full hover:bg-muted/50 focus-visible:ring-1 focus-visible:ring-ring border-input/40 md:w-auto px-4 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center gap-3 text-left">
                        <div className="h-6 w-6 rounded-md bg-primary/10 flex items-center justify-center text-primary text-xs font-bold shrink-0">
                            {initial}
                        </div>
                        <div className="flex flex-col flex-1 items-start text-sm leading-none hidden md:flex gap-0.5">
                            <span className="truncate font-semibold text-foreground/90">{user?.fullName || "User"}</span>
                        </div>
                        <ChevronDown className="ml-2 size-4 shrink-0 opacity-50 text-muted-foreground" />
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user?.fullName || "User"}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            {user?.email || "user@example.com"}
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:text-red-600 cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
