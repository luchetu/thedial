"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Search } from "lucide-react";
import { toast } from "sonner";
import { searchPhoneNumbers, buyPhoneNumber } from "@/features/phone-numbers/api";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useMyOrganization } from "@/features/organizations/hooks";

interface AvailablePhoneNumber {
    phoneNumber: string;
    friendlyName: string;
    lata: string;
    locality: string;
    region: string;
    capabilities: {
        voice: boolean;
        SMS: boolean;
        MMS: boolean;
    };
}

export function BuyNumberModal() {
    const [open, setOpen] = useState(false);
    const [areaCode, setAreaCode] = useState("");
    const [searching, setSearching] = useState(false);
    const [results, setResults] = useState<AvailablePhoneNumber[]>([]);
    const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
    const [buying, setBuying] = useState(false);
    const [ownershipType, setOwnershipType] = useState<"personal" | "organization">("personal");

    const { data: user } = useCurrentUser();
    const { data: org } = useMyOrganization();

    const handleSearch = async () => {
        if (areaCode.length < 3) {
            toast.error("Please enter at least 3 digits for area code");
            return;
        }
        setSearching(true);
        setResults([]);
        try {
            const response = await searchPhoneNumbers({
                country: "US",
                areaCode: areaCode,
                limit: 10
            });
            // Adapt API response to local type or use API type directly
            setResults(response.numbers.map((num: any) => ({
                phoneNumber: num.phoneNumber,
                friendlyName: num.friendlyName,
                lata: num.lata,
                locality: num.locality,
                region: num.region,
                capabilities: num.capabilities
            })));
        } catch (error) {
            toast.error("Failed to search numbers");
        } finally {
            setSearching(false);
        }
    };

    const handleBuy = async () => {
        if (!selectedNumber || !user?.id) return;
        setBuying(true);
        try {
            await buyPhoneNumber({
                userId: user.id,
                organizationId: ownershipType === "organization" && org ? org.id : undefined,
                phoneNumber: selectedNumber,
                country: "US"
            });
            toast.success(`Purchased ${selectedNumber}`, {
                description: "The number has been added to your account.",
            });
            setOpen(false);
            setResults([]);
            setAreaCode("");
            setSelectedNumber(null);
            // Trigger refresh logic? Maybe pass a callback prop
        } catch (error) {
            toast.error("Purchase failed", {
                description: "Please check your wallet balance and try again.",
            });
        } finally {
            setBuying(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>Buy New Number</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Purchase Phone Number</DialogTitle>
                    <DialogDescription>
                        Search for a number by area code. Numbers cost $2.00/month.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="flex items-end gap-2">
                        <div className="grid w-full items-center gap-1.5">
                            <Label htmlFor="areaCode">Area Code</Label>
                            <Input
                                id="areaCode"
                                placeholder="e.g. 415"
                                value={areaCode}
                                onChange={(e) => setAreaCode(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            />
                        </div>
                        <Button onClick={handleSearch} disabled={searching}>
                            {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                        </Button>
                    </div>

                    {/* Ownership Selection */}
                    <div className="space-y-3">
                        <Label>Assign Number To</Label>
                        <RadioGroup value={ownershipType} onValueChange={(v) => setOwnershipType(v as "personal" | "organization")} className="flex flex-col space-y-1">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="personal" id="personal" />
                                <Label htmlFor="personal" className="font-normal cursor-pointer">Me (Personal)</Label>
                            </div>
                            {org && (
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="organization" id="organization" />
                                    <Label htmlFor="organization" className="font-normal cursor-pointer">
                                        {org.name} <span className="text-xs text-muted-foreground">(Organization)</span>
                                    </Label>
                                </div>
                            )}
                        </RadioGroup>
                    </div>

                    <div className="space-y-2">
                        {results.length > 0 && (
                            <div className="rounded-md border p-2 space-y-2 max-h-[200px] overflow-y-auto">
                                {results.map((num) => (
                                    <div
                                        key={num.phoneNumber}
                                        className={`flex items-center justify-between p-2 rounded cursor-pointer border ${selectedNumber === num.phoneNumber ? "border-primary bg-primary/5" : "border-transparent hover:bg-muted"}`}
                                        onClick={() => setSelectedNumber(num.phoneNumber)}
                                    >
                                        <div className="flex flex-col">
                                            <span className="font-medium">{num.friendlyName}</span>
                                            <span className="text-xs text-muted-foreground">{num.locality}, {num.region}</span>
                                        </div>
                                        <span className="text-sm font-semibold">$2.00</span>
                                    </div>
                                ))}
                            </div>
                        )}
                        {results.length === 0 && !searching && areaCode.length >= 3 && (
                            <div className="text-center text-sm text-muted-foreground py-4">
                                No numbers found. Try a different area code.
                            </div>
                        )}
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)} disabled={buying}>Cancel</Button>
                    <Button onClick={handleBuy} disabled={!selectedNumber || buying}>
                        {buying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Purchase Number
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
