import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"; // I'll need to create this via command or manual file
import { Badge } from "@/components/ui/badge"; // Need this too
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useThreatStore } from "@/store/useThreatStore";
import { MoreHorizontal, ArrowRight } from "lucide-react";

import { ThreatAnalyzed } from "@/types";

interface ThreatsListProps {
    threats?: ThreatAnalyzed[];
}

export default function ThreatsList({ threats: propThreats }: ThreatsListProps) {
    const { threats: storeThreats } = useThreatStore();
    const navigate = useNavigate();

    const threats = propThreats || storeThreats;

    // Sort by timestamp desc
    const sortedThreats = [...threats].sort((a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return (
        <Card className="col-span-1 lg:col-span-3 border-muted bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Threats</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => navigate("/threats")}>
                    View All <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    {/* Fallback using standard HTML table if shadcn table not yet created, but I should create it */}
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                            <tr>
                                <th className="px-4 py-3">Threat ID</th>
                                <th className="px-4 py-3">Type</th>
                                <th className="px-4 py-3">Severity</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Time</th>
                                <th className="px-4 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedThreats.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                                        No threats detected yet.
                                    </td>
                                </tr>
                            ) : (
                                sortedThreats.map((threat) => (
                                    <tr key={threat.threatId} className="border-b border-muted hover:bg-muted/20">
                                        <td className="px-4 py-3 font-mono text-xs">{threat.threatId.substring(0, 8)}...</td>
                                        <td className="px-4 py-3 font-medium">
                                            {threat.analysis.attackTechniques[0]?.techniqueName || "Unknown"}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium 
                                      ${threat.analysis.attackTechniques.some(t => t.severity === 'critical') ? 'bg-red-500/20 text-red-500' :
                                                    threat.analysis.attackTechniques.some(t => t.severity === 'high') ? 'bg-orange-500/20 text-orange-500' :
                                                        threat.analysis.attackTechniques.some(t => t.severity === 'medium') ? 'bg-yellow-500/20 text-yellow-500' :
                                                            'bg-green-500/20 text-green-500'
                                                }`}>
                                                {threat.analysis.attackTechniques[0]?.severity.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 capitalize">{threat.status}</td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {formatDistanceToNow(new Date(threat.timestamp), { addSuffix: true })}
                                        </td>
                                        <td className="px-4 py-3">
                                            <Button variant="ghost" size="sm" onClick={() => navigate(`/threats/${threat.threatId}`)}>
                                                Details
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
