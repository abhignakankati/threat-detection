import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import ThreatDetail from "./pages/ThreatDetail";
import DefenseAdvisor from "./pages/DefenseAdvisor";
import KnowledgeBase from "./pages/KnowledgeBase";

// Placeholder pages for now
const Settings = () => <div className="p-4">Settings (Coming Soon)</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/threats" element={<Dashboard />} /> {/* Reuse Dashboard for list view for now, or redirect */}
            <Route path="/threats/:id" element={<ThreatDetail />} />
            <Route path="/defense" element={<DefenseAdvisor />} />
            <Route path="/knowledge" element={<KnowledgeBase />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
