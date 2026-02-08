import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    ShieldAlert,
    ShieldCheck,
    BookOpen,
    Settings,
    LogOut,
    Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

export default function Sidebar() {
    const location = useLocation();

    const handleLogout = () => {
        signOut(auth);
    };

    const navItems = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "Threats", path: "/threats", icon: ShieldAlert },
        { name: "Defense Advisor", path: "/defense", icon: ShieldCheck },
        { name: "Knowledge Base", path: "/knowledge", icon: BookOpen },
        { name: "Settings", path: "/settings", icon: Settings },
    ];

    return (
        <div className="flex h-screen w-64 flex-col border-r bg-card text-card-foreground">
            <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                <Link to="/" className="flex items-center gap-2 font-semibold">
                    <Activity className="h-6 w-6 text-blue-500" />
                    <span className="">ATT&CK-D3FEND</span>
                </Link>
            </div>
            <div className="flex-1 overflow-auto py-2">
                <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                                location.pathname === item.path
                                    ? "bg-muted text-primary"
                                    : "text-muted-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="mt-auto p-4 border-t">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20"
                    onClick={handleLogout}
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </div>
        </div>
    );
}
