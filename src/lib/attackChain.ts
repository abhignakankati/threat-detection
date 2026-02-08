import { ThreatAnalyzed, AttackChain } from "@/types";

export function detectAttackChains(threats: ThreatAnalyzed[]): AttackChain[] {
    const chains: AttackChain[] = [];
    const processedThreats = new Set<string>();

    // Sort threats by time
    const sortedThreats = [...threats].sort((a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );

    // Simple heuristic: Group threats by sourceIP within a time window (e.g., 24 hours)
    // Or just by sourceIP for now

    const threatsBySource = new Map<string, ThreatAnalyzed[]>();

    sortedThreats.forEach(threat => {
        const sourceIP = threat.eventData.sourceIP;
        if (sourceIP) {
            if (!threatsBySource.has(sourceIP)) {
                threatsBySource.set(sourceIP, []);
            }
            threatsBySource.get(sourceIP)?.push(threat);
        }
    });

    threatsBySource.forEach((sourceThreats, sourceIP) => {
        if (sourceThreats.length > 1) {
            // Check if they form a chain (progression of tactics)
            // e.g. Initial Access -> Execution -> Persistence

            // Simplified: if multiple threats from same IP, consider it a chain
            const threatIds = sourceThreats.map(t => t.threatId);

            // Calculate overall risk
            const overallRisk = Math.min(100, sourceThreats.reduce((acc, t) => acc + t.analysis.riskScore, 0));

            const stages = sourceThreats.map(t => ({
                stage: t.analysis.attackStage,
                techniques: t.analysis.attackTechniques.map(tech => tech.techniqueName),
                timestamp: t.timestamp
            }));

            // Create a deterministic ID based on threat IDs
            const chainId = `chain-${threatIds.sort().join('-')}`;

            chains.push({
                chainId,
                userId: sourceThreats[0].userId || 'unknown',
                threatIds,
                stages,
                overallRiskScore: overallRisk
            });
        }
    });

    return chains;
}
