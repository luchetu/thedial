"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Wallet, getMyWallet, getOrganizationWallet, updateAutoRecharge, createCheckoutSession } from "../api";
import { Loader2, Plus, Building2, User } from "lucide-react";
import { toast } from "sonner";
import { useMyOrganization } from "@/features/organizations/hooks";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function WalletCard() {
    const [wallet, setWallet] = useState<Wallet | null>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [view, setView] = useState<"personal" | "organization">("personal");
    const [autoRechargeEnabled, setAutoRechargeEnabled] = useState(false);
    const [threshold, setThreshold] = useState(500); // $5.00
    const [amount, setAmount] = useState(2000);      // $20.00

    const { data: org } = useMyOrganization();

    useEffect(() => {
        fetchWallet();
    }, [view, org]); // Re-fetch when view changes

    const fetchWallet = async () => {
        setLoading(true);
        try {
            let data: Wallet;
            if (view === "organization" && org) {
                data = await getOrganizationWallet(org.id);
            } else {
                data = await getMyWallet();
            }
            setWallet(data);
            setAutoRechargeEnabled(data.auto_recharge_enabled || false);
            setThreshold(data.auto_recharge_threshold || 500);
            setAmount(data.auto_recharge_amount || 2000);
        } catch (error) {
            console.error("Failed to fetch wallet:", error);
            setWallet(null);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateSettings = async () => {
        if (view === "organization") {
            toast("Not available", { description: "Auto-recharge for organizations coming soon." });
            return;
        }

        setUpdating(true);
        try {
            await updateAutoRecharge({
                enabled: autoRechargeEnabled,
                threshold,
                amount,
            });
            toast("Settings updated", {
                description: "Your auto-recharge settings have been saved.",
            });
        } catch (error) {
            toast("Error", {
                description: "Failed to update settings.",
            });
        } finally {
            setUpdating(false);
        }
    };

    const handleTopUp = async () => {
        try {
            // Hardcoded productId for MVP - in real app, select amount => productId
            // Pass organizationId if in Org view
            const orgId = view === "organization" && org ? org.id : undefined;
            const res = await createCheckoutSession("price_stub_topup_20", orgId);
            window.location.href = res.url;
        } catch (error) {
            toast("Error", {
                description: "Failed to initiate checkout.",
            });
        }
    };

    if (loading && !wallet) { // Show loader only on initial load or full reload
        return <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin" /></div>;
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Wallet Balance</CardTitle>
                        <CardDescription>Manage your prepaid credits for calls and numbers.</CardDescription>
                    </div>
                    {org && (
                        <Tabs value={view} onValueChange={(v) => setView(v as "personal" | "organization")} className="w-[200px]">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="personal"><User className="h-4 w-4 mr-2" /> Me</TabsTrigger>
                                <TabsTrigger value="organization"><Building2 className="h-4 w-4 mr-2" /> Org</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    )}
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                {!wallet ? (
                    <div className="text-red-500">Failed to load wallet.</div>
                ) : (
                    <>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-2xl font-bold">
                                    ${(wallet.balance_credits / 100).toFixed(2)}
                                </p>
                                <p className="text-sm text-muted-foreground">{wallet.currency} • {view === "organization" ? "Organization Wallet" : "Personal Wallet"}</p>
                            </div>
                            <Button onClick={handleTopUp}>
                                <Plus className="mr-2 h-4 w-4" /> Add Funds
                            </Button>
                        </div>

                        <div className="space-y-4 border-t pt-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="auto-recharge" className="flex flex-col space-y-1">
                                    <span>Auto-Recharge</span>
                                    <span className="font-normal text-xs text-muted-foreground">Automatically add funds when balance calls low.</span>
                                </Label>
                                <Switch
                                    id="auto-recharge"
                                    checked={autoRechargeEnabled}
                                    onCheckedChange={setAutoRechargeEnabled}
                                    disabled={view === "organization"}
                                />
                            </div>

                            {autoRechargeEnabled && (
                                <div className={`grid grid-cols-2 gap-4 ${view === "organization" ? "opacity-50 pointer-events-none" : ""}`}>
                                    <div className="space-y-2">
                                        <Label htmlFor="threshold">When balance below ($)</Label>
                                        <Input
                                            id="threshold"
                                            type="number"
                                            value={threshold / 100}
                                            onChange={(e) => setThreshold(Number(e.target.value) * 100)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="amount">Add amount ($)</Label>
                                        <Input
                                            id="amount"
                                            type="number"
                                            value={amount / 100}
                                            onChange={(e) => setAmount(Number(e.target.value) * 100)}
                                        />
                                    </div>
                                </div>
                            )}
                            {view === "organization" && (
                                <p className="text-xs text-muted-foreground italic">Auto-recharge configuration for organizations is currently managed by support.</p>
                            )}
                        </div>
                    </>
                )}
            </CardContent>
            <CardFooter>
                {view !== "organization" && (
                    <Button
                        variant="outline"
                        onClick={handleUpdateSettings}
                        disabled={updating}
                        className="ml-auto"
                    >
                        {updating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Settings
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
