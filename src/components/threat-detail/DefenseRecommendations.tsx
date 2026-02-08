import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DefenseRecommendation } from "@/types";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DefenseRecommendations({ recommendations }: { recommendations: DefenseRecommendation[] }) {
    return (
        <Card className="border-muted bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="text-green-500" />
                    Active Defense Guidelines
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {recommendations.map((rec) => (
                    <div key={rec.d3fendId} className="border border-muted rounded-lg p-4 bg-muted/10">
                        <div className="flex items-center justify-between mb-3">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-mono text-purple-400">{rec.d3fendId}</span>
                                    <h4 className="font-semibold">{rec.d3fendTechnique}</h4>
                                </div>
                            </div>
                            <Badge variant={rec.priority === 'immediate' ? 'destructive' : 'default'}>
                                {rec.priority} priority
                            </Badge>
                        </div>

                        <div className="space-y-2 mb-4">
                            {rec.implementationSteps.map((step, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <div className="min-w-[4px] h-[4px] mt-2 rounded-full bg-blue-500" />
                                    <span>{step}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between text-xs border-t border-muted pt-3">
                            <div className="flex gap-4">
                                <span>Effectiveness: <span className="text-green-400">{rec.effectiveness}%</span></span>
                                <span>Effort: <span className="text-yellow-400 capitalize">{rec.effort}</span></span>
                            </div>
                            <Button variant="link" size="sm" className="h-auto p-0 text-blue-400">
                                View Guide <ArrowRight className="ml-1 h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
