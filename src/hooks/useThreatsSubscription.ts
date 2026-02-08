import { useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useThreatStore } from '@/store/useThreatStore';
import { ThreatAnalyzed } from '@/types';
import { detectAttackChains } from '@/lib/attackChain';

export function useThreatsSubscription() {
    const { setThreats, setChains } = useThreatStore();

    useEffect(() => {
        const q = query(
            collection(db, 'threats'),
            orderBy('timestamp', 'desc'),
            limit(100)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const threats: ThreatAnalyzed[] = [];
            snapshot.forEach((doc) => {
                threats.push({ ...doc.data(), threatId: doc.id } as ThreatAnalyzed);
            });

            setThreats(threats);

            // Calculate chains on update
            if (threats.length > 0) {
                const chains = detectAttackChains(threats);
                setChains(chains);
            }
        }, (error) => {
            console.error("Error fetching threats:", error);
        });

        return () => unsubscribe();
    }, [setThreats, setChains]);
}
