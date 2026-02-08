import { DetectedTechnique, DefenseRecommendation } from "@/types";

const D3FEND_MAPPINGS: Record<string, DefenseRecommendation[]> = {
    "T1078": [
        {
            d3fendId: "D3-MFA",
            d3fendTechnique: "Multi-factor Authentication",
            priority: "immediate",
            implementationSteps: [
                "Enable MFA for all user accounts",
                "Enforce MFA for remote access",
                "Use hardware tokens for privileged accounts"
            ],
            effectiveness: 95,
            effort: "medium"
        },
        {
            d3fendId: "D3-ACL",
            d3fendTechnique: "Access Control List",
            priority: "high",
            implementationSteps: [
                "Review and update ACLs",
                "Implement least privilege principle",
                "Audit excessive permissions"
            ],
            effectiveness: 80,
            effort: "low"
        }
    ],
    "T1110": [
        {
            d3fendId: "D3-AL",
            d3fendTechnique: "Account Locking",
            priority: "immediate",
            implementationSteps: [
                "Configure account lockout policy after 5 failed attempts",
                "Set lockout duration to 30 minutes",
                "Implement admin unlock procedure"
            ],
            effectiveness: 90,
            effort: "low"
        },
        {
            d3fendId: "D3-CAPTCHA",
            d3fendTechnique: "CAPTCHA Challenge",
            priority: "high",
            implementationSteps: [
                "Add CAPTCHA to login forms",
                "Use invisible CAPTCHA where possible",
                "Monitor CAPTCHA solve rates"
            ],
            effectiveness: 85,
            effort: "medium"
        }
    ],
    "T1059": [
        {
            d3fendId: "D3-IFA",
            d3fendTechnique: "Input Format Analysis", // Correct name for Input Validation context often used
            priority: "immediate",
            implementationSteps: [
                "Sanitize all user inputs",
                "Use parameterized queries",
                "Validate input against allow-list"
            ],
            effectiveness: 95,
            effort: "medium"
        },
        {
            d3fendId: "D3-EPM",
            d3fendTechnique: "Endpoint Protection",
            priority: "high",
            implementationSteps: [
                "Install EDR solution",
                "Enable behavioral monitoring",
                "Block execution of unknown scripts"
            ],
            effectiveness: 85,
            effort: "high"
        }
    ],
    "T1046": [
        {
            d3fendId: "D3-NTF",
            d3fendTechnique: "Network Traffic Filtering",
            priority: "high",
            implementationSteps: [
                "Configure firewall rules to block unused ports",
                "Implement network segmentation",
                "Block internal scanning traffic"
            ],
            effectiveness: 80,
            effort: "medium"
        },
        {
            d3fendId: "D3-IDS",
            d3fendTechnique: "Intrusion Detection System",
            priority: "medium",
            implementationSteps: [
                "Deploy IDS sensors",
                "Configure signatures for scan detection",
                "Set up alerts for high-volume port access"
            ],
            effectiveness: 75,
            effort: "high"
        }
    ],
    "T1071": [
        {
            d3fendId: "D3-NTF",
            d3fendTechnique: "Network Traffic Filtering",
            priority: "immediate",
            implementationSteps: [
                "Block direct DNS queries to external resolvers",
                "Inspect DNS traffic for anomalies",
                "Whitelisting of allowed DNS servers"
            ],
            effectiveness: 80,
            effort: "medium"
        },
        {
            d3fendId: "D3-DNF",
            d3fendTechnique: "Domain Name Filtering",
            priority: "high",
            implementationSteps: [
                "Use a protective DNS service",
                "Block known malicious domains",
                "Filter newly registered domains"
            ],
            effectiveness: 85,
            effort: "low"
        }
    ],
    "T1499": [
        {
            d3fendId: "D3-RL",
            d3fendTechnique: "Rate Limiting",
            priority: "immediate",
            implementationSteps: [
                "Implement rate limiting per IP",
                "Configure burst allowances",
                "Throttle suspicious traffic sources"
            ],
            effectiveness: 90,
            effort: "medium"
        },
        {
            d3fendId: "D3-WAF",
            d3fendTechnique: "Web Application Firewall",
            priority: "high",
            implementationSteps: [
                "Enable WAF DoS protection rules",
                "Configure geo-blocking if applicable",
                "Tune sensitivity thresholds"
            ],
            effectiveness: 85,
            effort: "high"
        }
    ],
    "T1190": [
        {
            d3fendId: "D3-IFA",
            d3fendTechnique: "Input Format Analysis",
            priority: "immediate",
            implementationSteps: [
                "Validate all inputs",
                "Encode output data",
                "Use prepared statements"
            ],
            effectiveness: 95,
            effort: "medium"
        },
        {
            d3fendId: "D3-WAF",
            d3fendTechnique: "Web Application Firewall",
            priority: "high",
            implementationSteps: [
                "Enable SQLi protection rules",
                "Monitor WAF logs for attack patterns",
                "Regularly update WAF signatures"
            ],
            effectiveness: 90,
            effort: "high"
        }
    ]
};

export function getDefenseRecommendations(techniques: DetectedTechnique[]): DefenseRecommendation[] {
    const recommendations: DefenseRecommendation[] = [];
    const addedIds = new Set<string>();

    techniques.forEach(tech => {
        const recs = D3FEND_MAPPINGS[tech.techniqueId];
        if (recs) {
            recs.forEach(rec => {
                if (!addedIds.has(rec.d3fendId)) {
                    recommendations.push(rec);
                    addedIds.add(rec.d3fendId);
                }
            });
        }
    });

    // Sort by priority
    const priorityOrder = { immediate: 0, high: 1, medium: 2, low: 3 };
    return recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}
