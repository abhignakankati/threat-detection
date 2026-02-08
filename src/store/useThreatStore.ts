import { create } from 'zustand';
import { ThreatAnalyzed, AttackChain } from '../types';

interface ThreatStore {
    threats: ThreatAnalyzed[];
    chains: AttackChain[];
    activeThreats: number;
    criticalCount: number;
    avgRiskScore: number;
    setThreats: (threats: ThreatAnalyzed[]) => void;
    setChains: (chains: AttackChain[]) => void;
    addThreat: (threat: ThreatAnalyzed) => void;
    updateThreatStatus: (id: string, status: ThreatAnalyzed['status']) => void;
}

export const useThreatStore = create<ThreatStore>((set) => ({
    threats: [],
    chains: [],
    activeThreats: 0,
    criticalCount: 0,
    avgRiskScore: 0,
    setThreats: (threats) => {
        const active = threats.filter(t => t.status === 'detected' || t.status === 'analyzing').length;
        const critical = threats.filter(t => t.analysis.attackTechniques.some(tech => tech.severity === 'critical')).length;
        const totalRisk = threats.reduce((acc, curr) => acc + curr.analysis.riskScore, 0);
        const avg = threats.length > 0 ? Math.round(totalRisk / threats.length) : 0;

        set({
            threats,
            activeThreats: active,
            criticalCount: critical,
            avgRiskScore: avg
        });
    },
    setChains: (chains) => set({ chains }),
    addThreat: (threat) => set((state) => {
        const newThreats = [threat, ...state.threats];
        const active = newThreats.filter(t => t.status === 'detected' || t.status === 'analyzing').length;
        const critical = newThreats.filter(t => t.analysis.attackTechniques.some(tech => tech.severity === 'critical')).length;
        const totalRisk = newThreats.reduce((acc, curr) => acc + curr.analysis.riskScore, 0);
        const avg = newThreats.length > 0 ? Math.round(totalRisk / newThreats.length) : 0;

        return {
            threats: newThreats,
            activeThreats: active,
            criticalCount: critical,
            avgRiskScore: avg
        };
    }),
    updateThreatStatus: (id, status) => set((state) => ({
        threats: state.threats.map((t) => (t.threatId === id ? { ...t, status } : t)),
    })),
}));
