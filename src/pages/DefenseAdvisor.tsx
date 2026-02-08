import DefenseStrategyForm from "@/components/defense/DefenseStrategyForm";
import MitigationPriorityMatrix from "@/components/defense/MitigationPriorityMatrix";
import CoverageGapAnalysis from "@/components/defense/CoverageGapAnalysis";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Need to create Tabs
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function DefenseAdvisor() {
    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-10">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Defense Advisor</h1>
                <p className="text-muted-foreground">
                    Plan your cybersecurity strategy and analyze defense coverage.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DefenseStrategyForm />

                <Card className="border-muted bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Advisor Recommendations</CardTitle>
                        <CardDescription>Based on your input and threat history.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                            Complete the strategy form to generate a tailored defense plan.
                            Your current coverage indicates gaps in <span className="text-orange-400">Credential Access</span> and <span className="text-orange-400">Lateral Movement</span>.
                        </p>
                        <div className="p-4 rounded-lg bg-blue-950/30 border border-blue-900/30 text-sm">
                            <strong>Tip:</strong> Implementing MFA across all critical assets would reduce your risk score by approximately 25%.
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MitigationPriorityMatrix />
                <CoverageGapAnalysis />
            </div>
        </div>
    );
}
