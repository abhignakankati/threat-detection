import { create } from 'zustand';
import { User as AppUser } from '../types';
import { User as FirebaseUser } from 'firebase/auth';

interface AuthStore {
    user: AppUser | null;
    firebaseUser: FirebaseUser | null;
    loading: boolean;
    setUser: (user: AppUser | null) => void;
    setFirebaseUser: (user: FirebaseUser | null) => void;
    setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
    user: null,
    firebaseUser: null,
    loading: true,
    setUser: (user) => set({ user }),
    setFirebaseUser: (firebaseUser) => set({ firebaseUser }),
    setLoading: (loading) => set({ loading }),
}));
