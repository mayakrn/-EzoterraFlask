import { useState, useEffect } from 'react';
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Header } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";
import { ProfileModal } from "@/components/profile-modal";

import Home from "@/pages/home";
import Forecast from "@/pages/forecast";
import DailyForecast from "@/pages/daily-forecast";
import Practices from "@/pages/practices";
import Courses from "@/pages/courses";
import Subscription from "@/pages/subscription";
import Profile from "@/pages/profile";

function Router() {
  const [location, setLocation] = useLocation();
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleProfileOpen = () => {
    setShowProfileModal(true);
  };

  const handleProfileClose = () => {
    setShowProfileModal(false);
  };

  useEffect(() => {
    const handleOpenProfile = () => {
      setShowProfileModal(true);
    };
    
    window.addEventListener('openProfile', handleOpenProfile);
    return () => window.removeEventListener('openProfile', handleOpenProfile);
  }, []);

  return (
    <div className="max-w-md mx-auto min-h-screen relative">
      <Header onProfileOpen={handleProfileOpen} />
      
      <main className="pb-20">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/forecast" component={Forecast} />
          <Route path="/daily-forecast" component={DailyForecast} />
          <Route path="/practices" component={Practices} />
          <Route path="/courses" component={Courses} />
          <Route path="/profile" component={Profile} />
          <Route path="/account/subscription" component={Subscription} />
          <Route>
            <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-2xl font-bold mb-4">Страница не найдена</h1>
                <p className="text-white/70">Вернитесь на главную страницу</p>
              </div>
            </div>
          </Route>
        </Switch>
      </main>
      
      <BottomNav />
      
      <ProfileModal 
        isOpen={showProfileModal} 
        onClose={handleProfileClose} 
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
