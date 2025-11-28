import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* MAIN PAGES */
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import SubmitGrievance from "./pages/SubmitGrievance";
import TrackPetition from "./pages/TrackPetition";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

/* OFFICER PAGES */
import OfficerDashboard from "./components/officer/OfficerDashboard";
import OfficerPetitions from "./components/officer/OfficerPetitions";
import OfficerPetitionDetails from "./components/officer/OfficerPetitionDetails"


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <BrowserRouter>
        <Routes>

          {/* MAIN ROUTES */}
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/submit" element={<SubmitGrievance />} />
          <Route path="/track" element={<TrackPetition />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* PETITIONER ROUTES */}
          <Route path="/petitioner/dashboard" element={<Dashboard />} />

          {/* OFFICER ROUTES */}
          <Route path="/officer/dashboard" element={<OfficerDashboard />} />
          <Route path="/officer/petitions" element={<OfficerPetitions />} />
         <Route path="/officer/petitions" element={<OfficerPetitions />} />
         <Route path="/officer/petitions/:id" element={<OfficerPetitionDetails />} />

        

          {/* MUST BE LAST */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>

    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
