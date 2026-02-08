import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { analyzeEvent } from "@/lib/threatEngine";
import { calculateRiskScore } from "@/lib/riskScorer";
import { getDefenseRecommendations } from "@/lib/d3fendMapper";
import { SecurityEvent, ThreatAnalyzed } from "@/types";

export const ThreatService = {
    async analyzeAndSubmit(event: SecurityEvent, userId?: string): Promise<ThreatAnalyzed> {
        // 1. Analyze
        const techniques = analyzeEvent(event);
        const risk = calculateRiskScore(techniques, event);
        const defenses = getDefenseRecommendations(techniques);

        // 2. Construct Threat Object
        const threatData: Omit<ThreatAnalyzed, 'threatId'> = {
            timestamp: new Date().toISOString(), // Use format compatible with UI
            userId: userId || 'anonymous',
            status: techniques.length > 0 ? 'detected' : 'analyzing', // Default status
            eventData: event,
            analysis: {
                attackTechniques: techniques,
                riskScore: risk,
                attackStage: techniques[0]?.tactic || "Unknown"
            },
            defenseRecommendations: defenses,
            explanation: techniques.length > 0
                ? `Detected ${techniques.length} attack patterns including ${techniques.map(t => t.techniqueName).join(', ')}.`
                : "No immediate threats detected."
        };

        // 3. Persist to Firestore
        try {
            const docRef = await addDoc(collection(db, "threats"), {
                ...threatData,
                createdAt: serverTimestamp()
            });

            return {
                ...threatData,
                threatId: docRef.id
            };
        } catch (error) {
            console.error("Error submitting threat:", error);
            // Fallback for demo/offline
            return {
                ...threatData,
                threatId: Math.random().toString(36).substring(7)
            };
        }
    }
};
