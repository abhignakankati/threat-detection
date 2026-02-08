import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useThreatStore } from "@/store/useThreatStore";
import { ShieldAlert, Activity, Zap, ShieldCheck } from "lucide-react";

export default function StatsOverview() {
    const { threats, activeThreats, criticalCount, avgRiskScore } = useThreatStore();
    const mitigatedCount = threats.filter(t => t.status === "mitigated").length;

    const stats = [
        {
            title: "Active Threats",
            value: activeThreats,
            icon: ShieldAlert,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
            desc: "Currently under analysis"
        },
        {
            title: "Critical Alerts",
            value: criticalCount,
            icon: Zap,
            color: "text-red-500",
            bg: "bg-red-500/10",
            desc: "Immediate attention required"
        },
        {
            title: "Avg Risk Score",
            value: avgRiskScore,
            icon: Activity,
            color: "text-orange-500",
            bg: "bg-orange-500/10",
            desc: "Overall system risk level"
        },
        {
            title: "Mitigated",
            value: mitigatedCount,
            icon: ShieldCheck,
            color: "text-green-500",
            bg: "bg-green-500/10",
            desc: "Total threats resolved"
        }
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-muted">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {stat.title}
                        </CardTitle>
                        <div className={`p-2 rounded-full ${stat.bg}`}>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stat.desc}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
