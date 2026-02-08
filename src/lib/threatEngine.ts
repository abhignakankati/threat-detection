import { SecurityEvent, DetectedTechnique } from "@/types";

export function analyzeEvent(event: SecurityEvent): DetectedTechnique[] {
    const techniques: DetectedTechnique[] = [];

    // 1. Brute Force Attack (T1110)
    if ((event.failedLoginAttempts || 0) > 10 && (event.timeSpan || 0) < 600) {
        techniques.push({
            techniqueId: "T1110",
            techniqueName: "Brute Force",
            tactic: "Credential Access",
            confidence: 90,
            severity: "high",
            evidence: "High volume of failed login attempts in short time"
        });
    }

    // 2. Valid Accounts - Credential Stuffing (T1078)
    if ((event.failedLoginAttempts || 0) > 5 && (event.timeSpan || 0) < 300 && event.successfulLogin) {
        techniques.push({
            techniqueId: "T1078",
            techniqueName: "Valid Accounts",
            tactic: "Initial Access",
            confidence: 85,
            severity: "high",
            evidence: "Multiple failed attempts followed by success"
        });
    }

    // 3. Command Injection (T1059)
    const payload = event.payload || "";
    const requestPath = event.requestPath || "";
    if (
        payload.includes("eval") ||
        payload.includes("exec") ||
        requestPath.includes("<?php") ||
        payload.includes("<script>")
    ) {
        techniques.push({
            techniqueId: "T1059",
            techniqueName: "Command and Scripting Interpreter",
            tactic: "Execution",
            confidence: 95,
            severity: "critical",
            evidence: "Command injection patterns in request"
        });
    }

    // 4. Network Service Scanning (T1046)
    if ((event.uniquePortsAccessed || 0) > 20 && (event.timeSpan || 0) < 60) {
        techniques.push({
            techniqueId: "T1046",
            techniqueName: "Network Service Scanning",
            tactic: "Discovery",
            confidence: 85,
            severity: "medium",
            evidence: "Port scanning activity detected"
        });
    }

    // 5. DNS Tunneling - C2 (T1071)
    if (event.protocol === "DNS" && (event.queryLength || 0) > 50 && (event.subdomainCount || 0) > 5) {
        techniques.push({
            techniqueId: "T1071",
            techniqueName: "Application Layer Protocol",
            tactic: "Command and Control",
            confidence: 75,
            severity: "high",
            evidence: "Suspicious DNS tunneling patterns"
        });
    }

    // 6. Endpoint DoS (T1499)
    if ((event.requestsPerSecond || 0) > 100 && (event.sourceIPCount || 0) < 5) {
        techniques.push({
            techniqueId: "T1499",
            techniqueName: "Endpoint Denial of Service",
            tactic: "Impact",
            confidence: 90,
            severity: "critical",
            evidence: "DDoS attack pattern detected"
        });
    }

    // 7. SQL Injection (T1190)
    if (
        requestPath.includes("' OR '1'='1") ||
        payload.includes("UNION SELECT") ||
        payload.includes("DROP TABLE")
    ) {
        techniques.push({
            techniqueId: "T1190",
            techniqueName: "Exploit Public-Facing Application",
            tactic: "Initial Access",
            confidence: 95,
            severity: "critical",
            evidence: "SQL injection attempt detected"
        });
    }

    // 8. Unusual Login Location (T1078)
    if (event.loginFromUnusualLocation && event.loginTime === "offHours") {
        // Check if T1078 is already added to avoid duplicates if both rules trigger, usually they are distinct nuances
        // But T1078 is Valid Accounts. It can be compromised credentials.
        // Getting existing T1078
        const existing = techniques.find(t => t.techniqueId === "T1078");
        if (!existing) {
            techniques.push({
                techniqueId: "T1078",
                techniqueName: "Valid Accounts",
                tactic: "Initial Access",
                confidence: 70,
                severity: "medium",
                evidence: "Login from unusual location during off-hours"
            });
        } else {
            // Boost confidence of existing
            existing.confidence = Math.min(100, existing.confidence + 10);
            existing.evidence += "; Login from unusual location during off-hours";
        }
    }

    return techniques;
}
