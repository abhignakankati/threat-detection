import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Loader2 } from "lucide-react";

export default function ProtectedRoute() {
    const { user, firebaseUser, setFirebaseUser, setLoading, loading } = useAuthStore();
    const [isAuthChecked, setIsAuthChecked] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user);
            setLoading(false);
            setIsAuthChecked(true);
        });

        return () => unsubscribe();
    }, [setFirebaseUser, setLoading]);

    if (!isAuthChecked || loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background text-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
        );
    }

    if (!firebaseUser) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
