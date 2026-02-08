import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, Cell, Label } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MitigationPriorityMatrix() {
    const data = [
        { x: 10, y: 95, z: 100, name: 'MFA', effort: 'Medium', impact: 'High' },
        { x: 20, y: 80, z: 80, name: 'Network Filtering', effort: 'Low', impact: 'High' },
        { x: 80, y: 90, z: 90, name: 'EDR', effort: 'High', impact: 'High' },
        { x: 30, y: 40, z: 50, name: 'User Training', effort: 'Medium', impact: 'Medium' },
        { x: 90, y: 30, z: 40, name: 'Honey Pot', effort: 'High', impact: 'Low' },
    ];

    return (
        <Card className="border-muted bg-card/50 backdrop-blur-sm h-[400px]">
            <CardHeader>
                <CardTitle>Mitigation Priority Matrix (Impact vs Effort)</CardTitle>
            </CardHeader>
            <CardContent className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                    >
                        <XAxis type="number" dataKey="x" name="Effort" unit="%" label={{ value: 'Effort', position: 'insideBottomRight', offset: 0, fill: '#888' }} />
                        <YAxis type="number" dataKey="y" name="Impact" unit="%" label={{ value: 'Impact', angle: -90, position: 'insideLeft', fill: '#888' }} />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }}
                            contentStyle={{ backgroundColor: '#1A1F3A', borderColor: '#2A3055', color: '#fff' }}
                        />
                        <Scatter name="Defenses" data={data} fill="#8884d8">
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.y > 80 ? (entry.x < 30 ? '#00D9FF' : '#34C759') : '#888'} />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
