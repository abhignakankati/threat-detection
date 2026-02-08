import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
    return (
        <div className="flex min-h-screen w-full bg-background no-scrollbar">
            <Sidebar />
            <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden p-4 md:p-6 no-scrollbar">
                <Outlet />
            </main>
        </div>
    );
}
