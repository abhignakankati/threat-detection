import { useParams, useNavigate } from "react-router-dom";
import { useThreatStore } from "@/store/useThreatStore";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, ShieldCheck, Trash2 } from "lucide-react";
import EventData from "@/components/threat-detail/EventData";
import TechniqueAnalysis from "@/components/threat-detail/TechniqueAnalysis";
import DefenseRecommendations from "@/components/threat-detail/DefenseRecommendations";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function ThreatDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { threats, updateThreatStatus } = useThreatStore();

    const threat = threats.find(t => t.threatId === id);

    if (!threat) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
                <h2 className="text-2xl font-bold text-muted-foreground">Threat Not Found</h2>
                <Button onClick={() => navigate("/")} variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                </Button>
            </div>
        );
    }

    const handleMitigate = () => {
        updateThreatStatus(threat.threatId, 'mitigated');
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                        <h1 className="text-3xl font-bold tracking-tight">Threat Analysis</h1>
                    </div>
                    <div className="flex items-center gap-3 ml-11">
                        <Badge variant="outline" className="font-mono">{threat.threatId}</Badge>
                        <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                        <span className="text-muted-foreground text-sm">
                            {format(new Date(threat.timestamp), "MMM dd, yyyy HH:mm:ss")}
                        </span>
                        <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                        <Badge className={`${threat.status === 'detected' ? 'bg-red-500' :
                                threat.status === 'mitigated' ? 'bg-green-500' :
                                    'bg-blue-500'
                            }`}>
                            {threat.status}
                        </Badge>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline">
                        <Share2 className="mr-2 h-4 w-4" /> Share Report
                    </Button>
                    {threat.status !== 'mitigated' && (
                        <Button onClick={handleMitigate} className="bg-green-600 hover:bg-green-700 text-white">
                            <ShieldCheck className="mr-2 h-4 w-4" /> Mark Mitigated
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Analysis Column */}
                <div className="lg:col-span-2 space-y-6">
                    <TechniqueAnalysis techniques={threat.analysis.attackTechniques} />
                    <DefenseRecommendations recommendations={threat.defenseRecommendations} />
                </div>

                {/* Sidebar Data Column */}
                <div className="space-y-6">
                    <EventData event={threat.eventData} />

                    {/* Quick Actions / Risk Context */}
                    <div className="p-4 rounded-lg bg-blue-950/30 border border-blue-900/30">
                        <h4 className="font-semibold mb-2 text-blue-200">AI Insight</h4>
                        <p className="text-sm text-blue-100/70">
                            {threat.explanation}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
