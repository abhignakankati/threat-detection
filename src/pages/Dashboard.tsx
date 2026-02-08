import { useState } from "react";
import StatsOverview from "@/components/dashboard/StatsOverview";
import RiskGauge from "@/components/dashboard/RiskGauge";
import AttackTimeline from "@/components/dashboard/AttackTimeline";
import ThreatsList from "@/components/dashboard/ThreatsList";
import FilterBar from "@/components/dashboard/FilterBar";
import AttackGraph from "@/components/dashboard/AttackGraph";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useThreatStore } from "@/store/useThreatStore";
import { analyzeEvent } from "@/lib/threatEngine";
import { calculateRiskScore } from "@/lib/riskScorer";
import { getDefenseRecommendations } from "@/lib/d3fendMapper";
import { ThreatAnalyzed } from "@/types";

export default function Dashboard() {
    const { threats, addThreat } = useThreatStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [filterType, setFilterType] = useState("all");

    // Filter logic
    const filteredThreats = threats.filter(t => {
        const matchesSearch =
            t.threatId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.eventData.sourceIP.includes(searchQuery) ||
            t.analysis.attackTechniques.some(tech =>
                tech.techniqueName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                tech.techniqueId.toLowerCase().includes(searchQuery.toLowerCase())
            );

        let matchesFilter = true;
        if (filterType === 'all') matchesFilter = true;
        else if (filterType === 'active') matchesFilter = (t.status === 'detected' || t.status === 'analyzing');
        else if (filterType === 'critical') matchesFilter = t.analysis.riskScore > 80 || t.analysis.attackTechniques.some(tech => tech.severity === 'critical');
        else if (filterType === 'high') matchesFilter = t.analysis.riskScore > 60 || t.analysis.attackTechniques.some(tech => tech.severity === 'high');

        return matchesSearch && matchesFilter;
    });

    const simulateAttack = () => {
        // Generate a random attack for demo purposes
        const attackTypes = [
            { type: "Brute Force", id: "T1110", fail: 15, time: 60, success: false },
            { type: "SQL Injection", id: "T1190", payload: "' OR '1'='1" },
            { type: "Command Injection", id: "T1059", payload: "eval(base64...)" }
        ];
        const rand = attackTypes[Math.floor(Math.random() * attackTypes.length)];

        // Create mock event
        const event = {
            eventType: 'api_request',
            sourceIP: '192.168.1.50',
            timestamp: new Date(),
            failedLoginAttempts: rand.fail,
            timeSpan: rand.time,
            payload: rand.payload,
            requestPath: rand.payload ? '/api/login' : undefined,
            requestMethod: 'POST'
        };

        // Analyze using our engine
        const techniques = analyzeEvent(event);
        const risk = calculateRiskScore(techniques, event);
        const defenses = getDefenseRecommendations(techniques);

        const threat: ThreatAnalyzed = {
            threatId: Math.random().toString(36).substring(7),
            timestamp: new Date().toISOString(),
            status: "analyzing",
            eventData: event,
            analysis: {
                attackTechniques: techniques,
                riskScore: risk,
                attackStage: techniques[0]?.tactic || "Initial Access"
            },
            defenseRecommendations: defenses,
            explanation: `Detected ${techniques.length} attack patterns.`
        };

        addThreat(threat);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <Button onClick={simulateAttack} variant="destructive">
                        <Plus className="mr-2 h-4 w-4" />
                        Simulate Attack
                    </Button>
                </div>
            </div>

            <StatsOverview />


            <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
                <div className="col-span-1 lg:col-span-4 space-y-4">
                    <AttackTimeline />
                    <AttackGraph />
                </div>
                <div className="col-span-1 lg:col-span-3 h-full">
                    <RiskGauge />
                </div>
            </div>

            <div className="space-y-4">
                <FilterBar onSearch={setSearchQuery} onFilterChange={setFilterType} />
                <ThreatsList threats={filteredThreats} />
            </div>
        </div>
    );
}
