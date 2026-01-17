"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { invitesApi, PublicInviteDetails } from "@/features/invites/api";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser"; // Corrected import
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function JoinPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get("token");
    const { data: user, isLoading: isAuthLoading } = useCurrentUser(); // Corrected usage

    const [invite, setInvite] = useState<PublicInviteDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [isAccepting, setIsAccepting] = useState(false);

    useEffect(() => {
        if (!token) {
            setError("Missing invite token");
            setIsLoading(false);
            return;
        }

        invitesApi.getPublicInvite(token)
            .then(setInvite)
            .catch(() => setError("Invalid or expired invite link"))
            .finally(() => setIsLoading(false));
    }, [token]);

    const handleAccept = async () => {
        if (!token) return;
        setIsAccepting(true);
        try {
            await invitesApi.acceptInvite(token);
            toast.success("Joined successfully!");
            router.push("/dashboard");
        } catch (err) {
            toast.error("Failed to join organization");
            console.error(err);
            setIsAccepting(false);
        }
    };

    if (isLoading || isAuthLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error || !invite) {
        return (
            <div className="flex h-screen items-center justify-center p-4">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-destructive">Error</CardTitle>
                        <CardDescription>{error || "Something went wrong"}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link href="/">
                            <Button variant="outline" className="w-full">Back to Home</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex h-screen items-center justify-center p-4 bg-muted/20">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Join {invite.organization_name}</CardTitle>
                    <CardDescription className="text-base mt-2">
                        You have been invited to join <strong>{invite.organization_name}</strong> as a <strong>{invite.role}</strong>.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="bg-muted p-4 rounded-lg text-center">
                        <p className="text-sm text-muted-foreground mb-1">Invitation for</p>
                        <p className="font-medium">{invite.email}</p>
                    </div>

                    {!user ? (
                        <div className="space-y-3">
                            <p className="text-center text-sm text-muted-foreground">
                                You need to be logged in to accept this invitation.
                            </p>
                            <Link href={`/auth/login?redirect=/join?token=${token}`}>
                                <Button className="w-full">Log In to Accept</Button>
                            </Link>
                            {/* Ideally pass email to register form to pre-fill */}
                            <div className="text-center text-xs">
                                Don't have an account? <Link href="/auth/register" className="underline hover:text-primary">Sign up</Link>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <div className="flex items-center justify-center gap-2 py-2">
                                <span className="h-2 w-2 rounded-full bg-green-500" />
                                <span className="text-sm">Logged in as {user.email}</span>
                            </div>
                            {user.email !== invite.email && (
                                <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded text-center border border-amber-200">
                                    Warning: You are logged in as a different user than the invite was sent to.
                                </div>
                            )}
                            <Button className="w-full" size="lg" onClick={handleAccept} disabled={isAccepting}>
                                {isAccepting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Joining...
                                    </>
                                ) : (
                                    "Accept & Join Team"
                                )}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
