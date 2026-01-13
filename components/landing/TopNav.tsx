import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export default function TopNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="group inline-flex items-center font-sans text-xl md:text-2xl font-bold">
          <Logo size={40} className="text-primary" />
          <span className="font-bold tracking-tight text-foreground ml-2 leading-none">thedial</span>
        </Link>
        <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-foreground focus:outline-none">
              Industries <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem asChild>
                <Link href="/solutions/real-estate">Real Estate</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/solutions/healthcare">Healthcare</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/solutions/legal">Legal</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/solutions/finance">Finance</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/solutions/insurance">Insurance</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>



          <Link href="/enterprise" className="transition-colors hover:text-foreground">
            Enterprise
          </Link>
          <Link href="/pricing" className="transition-colors hover:text-foreground">
            Pricing
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/auth/login"
            className="text-sm font-medium text-primary transition-colors hover:opacity-80 px-4"
          >
            Sign In
          </Link>
          <Link
            href="/demo"
            className="hidden items-center justify-center rounded-full bg-secondary px-5 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80 sm:inline-flex"
          >
            Request Demo
          </Link>
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:opacity-90"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}


