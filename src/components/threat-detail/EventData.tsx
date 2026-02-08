import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SecurityEvent } from "@/types";

export default function EventData({ event }: { event: SecurityEvent }) {
    return (
        <Card className="border-muted bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Raw Event Data</CardTitle>
            </CardHeader>
            <CardContent>
                <pre className="bg-slate-950 p-4 rounded-md overflow-x-auto text-xs font-mono text-green-400">
                    {JSON.stringify(event, null, 2)}
                </pre>
            </CardContent>
        </Card>
    );
}
