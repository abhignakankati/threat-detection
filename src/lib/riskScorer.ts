import { DetectedTechnique, SecurityEvent } from "@/types";

export function calculateRiskScore(techniques: DetectedTechnique[], eventData: SecurityEvent): number {
    let baseScore = 0;

    // Severity weights
    const severityWeights = {
        critical: 40,
        high: 25,
        medium: 15,
        low: 5
    };

    // Calculate base from techniques
    techniques.forEach(tech => {
        baseScore += (tech.confidence / 100) * severityWeights[tech.severity];
    });

    // Context modifiers
    const modifiers = {
        isInternalIP: -10,
        isRepeatedOffender: +20,
        offBusinessHours: +15,
        multipleFailedAttempts: +25,
        targetsCriticalSystem: +30
    };

    // Apply modifiers based on eventData
    if (eventData.sourceIP?.startsWith('192.168') || eventData.sourceIP?.startsWith('10.')) {
        baseScore += modifiers.isInternalIP;
    }

    // Mock check for repeated offender or allow passing it in
    // For now we assume if failedLoginAttempts is high it mimics repeated offender behavior
    if ((eventData.failedLoginAttempts || 0) > 20) {
        baseScore += modifiers.isRepeatedOffender;
    }

    // Check off hours (simple check 6pm to 6am) or allow simple override
    const hour = new Date(eventData.timestamp).getHours();
    if (hour < 6 || hour > 22) {
        baseScore += modifiers.offBusinessHours;
    }

    if ((eventData.failedLoginAttempts || 0) > 5) {
        baseScore += modifiers.multipleFailedAttempts;
    }

    // Cap score
    return Math.min(100, Math.max(0, Math.round(baseScore)));
}
