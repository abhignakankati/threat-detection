import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useThreatStore } from "@/store/useThreatStore";
import { format } from "date-fns";

export default function AttackTimeline() {
    const { threats } = useThreatStore();

    // Group threats by hour/day
    // For simplicity, let's just show recent 10 threats in order
    // Or bucket by time

    // Data prep: last 7 days or 24 hours
    const data = threats.map(t => ({
        name: format(new Date(t.timestamp), 'HH:mm'),
        severity: t.analysis.attackTechniques[0]?.severity === 'critical' ? 4 :
            t.analysis.attackTechniques[0]?.severity === 'high' ? 3 :
                t.analysis.attackTechniques[0]?.severity === 'medium' ? 2 : 1,
        id: t.threatId
    })).slice(0, 20); // Last 20

    return (
        <Card className="col-span-1 lg:col-span-4 border-muted bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Attack Timeline</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#888888' }} />
                            <YAxis hide />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1A1F3A', borderColor: '#2A3055', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                                cursor={{ fill: 'transparent' }}
                            />
                            <Bar dataKey="severity" radius={[4, 4, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={
                                        entry.severity === 4 ? '#FF3B30' :
                                            entry.severity === 3 ? '#FF9500' :
                                                entry.severity === 2 ? '#FFCC00' : '#34C759'
                                    } />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
