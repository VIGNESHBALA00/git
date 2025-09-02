import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/components/AuthProvider";
import { Login } from "@/components/Login";
import { Layout } from "@/components/Layout";
import { Dashboard } from "@/components/Dashboard";
import { CrimeMap } from "@/components/CrimeMap";
import { Analytics } from "@/components/Analytics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/map" element={<CrimeMap />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/cases" element={<div className="p-8 text-center text-muted-foreground">Case Management - Coming Soon</div>} />
              <Route path="/alerts" element={<div className="p-8 text-center text-muted-foreground">Alert System - Coming Soon</div>} />
              <Route path="/users" element={<div className="p-8 text-center text-muted-foreground">User Management - Coming Soon</div>} />
              <Route path="/settings" element={<div className="p-8 text-center text-muted-foreground">System Settings - Coming Soon</div>} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
