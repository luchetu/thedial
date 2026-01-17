"use client";

import { useEffect, useState } from "react";
import { LedgerEntry, getMyLedger } from "../api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

export function TransactionHistory() {
    const [entries, setEntries] = useState<LedgerEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLedger();
    }, []);

    const fetchLedger = async () => {
        try {
            const data = await getMyLedger(20, 0);
            setEntries(data);
        } catch (error) {
            console.error("Failed to fetch ledger:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin" /></div>;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {entries.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground p-8">
                                    No transactions found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            entries.map((entry) => (
                                <TableRow key={entry.id}>
                                    <TableCell>
                                        {format(new Date(entry.created_at), "MMM d, yyyy HH:mm")}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="capitalize">{entry.event_type.replace(/_/g, " ")}</span>
                                            {entry.meta?.description && (
                                                <span className="text-xs text-muted-foreground">
                                                    {(entry.meta as unknown as { description: string })?.description}
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className={`text-right ${entry.amount > 0 ? "text-green-600" : "text-primary"}`}>
                                        {entry.amount > 0 ? "+" : ""}${(entry.amount / 100).toFixed(2)}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
