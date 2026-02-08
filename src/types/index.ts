export type UserRole = "student" | "analyst" | "developer" | "admin";

export interface User {
    uid: string;
    email: string;
    role: UserRole;
    organization?: string;
    createdAt: any; // Firebase Timestamp or Date
    preferences: {
        notifications: boolean;
        theme: "light" | "dark";
    };
}

export interface SecurityEvent {
    eventType: string;
    sourceIP: string;
    destinationIP?: string;
    protocol?: string;
    payload?: string;
    requestMethod?: string;
    requestPath?: string;
    failedLoginAttempts?: number;
    successfulLogin?: boolean;
    timestamp: any;
    // Additional fields for specific rules
    timeSpan?: number;
    uniquePortsAccessed?: number;
    queryLength?: number;
    subdomainCount?: number;
    requestsPerSecond?: number;
    sourceIPCount?: number;
    loginFromUnusualLocation?: boolean;
    loginTime?: string;
}

export type Severity = "low" | "medium" | "high" | "critical";
export type ThreatStatus = "analyzing" | "detected" | "mitigated" | "false_positive";
export type Priority = "immediate" | "high" | "medium" | "low";

export interface DetectedTechnique {
    techniqueId: string;
    techniqueName: string;
    tactic: string;
    confidence: number;
    severity: Severity;
    evidence: string;
}

export interface DefenseRecommendation {
    d3fendId: string;
    d3fendTechnique: string;
    priority: Priority;
    implementationSteps: string[];
    effectiveness: number;
    effort: "low" | "medium" | "high";
}

export interface ThreatAnalyzed {
    threatId: string;
    timestamp: any;
    userId?: string;
    status: ThreatStatus;
    eventData: SecurityEvent;
    analysis: {
        attackTechniques: DetectedTechnique[];
        riskScore: number;
        attackStage: string;
    };
    defenseRecommendations: DefenseRecommendation[];
    explanation: string;
}

export interface AttackChain {
    chainId: string;
    userId: string;
    threatIds: string[];
    stages: {
        stage: string;
        techniques: string[];
        timestamp: any;
    }[];
    overallRiskScore: number;
}
