import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useThreatStore } from "@/store/useThreatStore";

export default function RiskGauge() {
    const { avgRiskScore } = useThreatStore();

    // Create data for the semi-circle gauge
    // We want a range from 0 to 100
    // Value is the score
    // Rest is 100 - score
    const data = [
        { name: "Risk", value: avgRiskScore },
        { name: "Safe", value: 100 - avgRiskScore },
    ];

    const cx = "50%";
    const cy = "70%";
    const iR = 60;
    const oR = 80;

    let color = "#34C759"; // Low
    if (avgRiskScore > 30) color = "#FFCC00"; // Medium
    if (avgRiskScore > 60) color = "#FF9500"; // High
    if (avgRiskScore > 80) color = "#FF3B30"; // Critical

    return (
        <Card className="col-span-1 border-muted bg-card/50 backdrop-blur-sm h-full">
            <CardHeader>
                <CardTitle>System Risk Level</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center p-0 pb-6">
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                dataKey="value"
                                startAngle={180}
                                endAngle={0}
                                data={data}
                                cx={cx}
                                cy={cy}
                                innerRadius={iR}
                                outerRadius={oR}
                                stroke="none"
                            >
                                <Cell fill={color} />
                                <Cell fill="#1A1F3A" />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="text-center -mt-10">
                    <div className="text-4xl font-bold" style={{ color }}>
                        {avgRiskScore}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                        Risk Score (0-100)
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
