import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./contexts/AuthContext";
import StartPage from "./pages/StartPage";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import HabitEngine from "./pages/HabitEngine";
import FutureSimulator from "./pages/FutureSimulator";
import SkillTreePage from "./pages/SkillTreePage";
import FinancePage from "./pages/FinancePage";
import HealthPage from "./pages/HealthPage";
import TimelinePage from "./pages/TimelinePage";

const queryClient = new QueryClient();

const App = () => {
  const [entered, setEntered] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AnimatePresence>
            {!entered && <StartPage onEnter={() => setEntered(true)} />}
          </AnimatePresence>
          {entered && (
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/habits" element={<HabitEngine />} />
                <Route path="/simulator" element={<FutureSimulator />} />
                <Route path="/skills" element={<SkillTreePage />} />
                <Route path="/finance" element={<FinancePage />} />
                <Route path="/health" element={<HealthPage />} />
                <Route path="/timeline" element={<TimelinePage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          )}
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
