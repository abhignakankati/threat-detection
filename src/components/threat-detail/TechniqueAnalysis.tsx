import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DetectedTechnique } from "@/types";
import { Badge } from "@/components/ui/badge";

export default function TechniqueAnalysis({ techniques }: { techniques: DetectedTechnique[] }) {
    return (
        <Card className="border-muted bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>MITRE ATT&CK Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {techniques.map((tech) => (
                    <div key={tech.techniqueId} className="border border-muted rounded-lg p-4 bg-muted/10">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="border-blue-500 text-blue-400 font-mono">
                                    {tech.techniqueId}
                                </Badge>
                                <h4 className="font-semibold text-lg">{tech.techniqueName}</h4>
                            </div>
                            <Badge
                                className={`${tech.severity === 'critical' ? 'bg-red-500' :
                                        tech.severity === 'high' ? 'bg-orange-500' :
                                            tech.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                                    }`}
                            >
                                {tech.severity}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                            <div>
                                <span className="text-muted-foreground block">Tactic:</span>
                                <span className="text-foreground">{tech.tactic}</span>
                            </div>
                            <div>
                                <span className="text-muted-foreground block">Confidence:</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500"
                                            style={{ width: `${tech.confidence}%` }}
                                        />
                                    </div>
                                    <span className="text-xs">{tech.confidence}%</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-3 p-3 bg-red-900/10 border border-red-900/20 rounded text-sm text-red-200">
                            <span className="font-semibold">Evidence:</span> {tech.evidence}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
