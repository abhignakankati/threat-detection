import TechniqueExplorer from "@/components/knowledge/TechniqueExplorer";

export default function KnowledgeBase() {
    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-10">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">ATT&CK Knowledge Base</h1>
                <p className="text-muted-foreground">
                    Explore MITRE ATT&CK tactics and techniques to understand adversary behaviors.
                </p>
            </div>

            <TechniqueExplorer />
        </div>
    );
}
