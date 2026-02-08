import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { tactics, techniques } from "@/lib/mitreMock";

export default function TechniqueExplorer() {
    const [selectedTactic, setSelectedTactic] = useState<string | null>(null);
    const [search, setSearch] = useState("");

    const filteredTechniques = techniques.filter(t =>
        (selectedTactic ? t.tactic === selectedTactic : true) &&
        (search ? t.name.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase()) : true)
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tactics Sidebar */}
            <div className="space-y-2">
                <h3 className="font-semibold mb-3">Tactics (Kill Chain)</h3>
                {tactics.map(tactic => (
                    <div
                        key={tactic.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${selectedTactic === tactic.name
                                ? 'bg-blue-500/20 border-blue-500 text-blue-200'
                                : 'bg-card/50 border-muted hover:bg-muted/50'
                            }`}
                        onClick={() => setSelectedTactic(selectedTactic === tactic.name ? null : tactic.name)}
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{tactic.name}</span>
                            <ChevronRight className={`h-4 w-4 transition-transform ${selectedTactic === tactic.name ? 'rotate-90' : ''}`} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Techniques List */}
            <div className="md:col-span-2 space-y-4">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search techniques..."
                        className="pl-8 bg-card/50"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="grid gap-4">
                    {filteredTechniques.length === 0 ? (
                        <div className="text-center p-8 text-muted-foreground bg-card/30 rounded-lg border border-dashed border-muted">
                            No techniques found matching your criteria.
                        </div>
                    ) : (
                        filteredTechniques.map(tech => (
                            <Card key={tech.id} className="bg-card/50 border-muted hover:border-blue-500/50 transition-colors cursor-pointer">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-base font-medium flex items-center gap-2">
                                            {tech.name}
                                            <Badge variant="outline" className="font-normal font-mono text-xs">{tech.id}</Badge>
                                        </CardTitle>
                                        <Badge variant="secondary" className="text-xs">{tech.tactic}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        {tech.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
