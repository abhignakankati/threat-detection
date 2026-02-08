import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CoverageGapAnalysis() {
    const data = [
        { subject: 'Initial Access', A: 120, fullMark: 150 },
        { subject: 'Execution', A: 98, fullMark: 150 },
        { subject: 'Persistence', A: 86, fullMark: 150 },
        { subject: 'Privilege Esc.', A: 99, fullMark: 150 },
        { subject: 'Defense Evasion', A: 85, fullMark: 150 },
        { subject: 'Credential Access', A: 65, fullMark: 150 },
    ];

    return (
        <Card className="border-muted bg-card/50 backdrop-blur-sm h-[400px]">
            <CardHeader>
                <CardTitle>Defense Coverage Gap Analysis</CardTitle>
            </CardHeader>
            <CardContent className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid stroke="#2A3055" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#888' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                        <Radar
                            name="Current Coverage"
                            dataKey="A"
                            stroke="#BF5AF2"
                            strokeWidth={2}
                            fill="#BF5AF2"
                            fillOpacity={0.3}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
