import { useState, useEffect } from 'react';
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { LoadingScreen } from "@/components/loading-screen";
import { Header } from "@/components/header";
import { NavigationMenu } from "@/components/navigation-menu";
import { BottomNavigation } from "@/components/bottom-navigation";

import Home from "@/pages/home";
import BirthProfile from "@/pages/birth-profile";
import DailyForecast from "@/pages/daily-forecast";
import PDFPassport from "@/pages/pdf-passport";
import Practices from "@/pages/practices";
import NotFound from "@/pages/not-found";

function Router() {
  const [location, setLocation] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Handle loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleMenuClick = () => {
    setIsMenuOpen(true);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  const handleNavigate = (path: string) => {
    setLocation(path);
    setIsMenuOpen(false);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="max-w-md mx-auto bg-space-950 min-h-screen relative">
      <Header onMenuClick={handleMenuClick} />
      
      <NavigationMenu
        isOpen={isMenuOpen}
        onClose={handleMenuClose}
        onNavigate={handleNavigate}
        currentPath={location}
      />
      
      <main className="pb-20">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/profile" component={BirthProfile} />
          <Route path="/forecast" component={DailyForecast} />
          <Route path="/passport" component={PDFPassport} />
          <Route path="/practices" component={Practices} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      <BottomNavigation
        currentPath={location}
        onNavigate={handleNavigate}
      />
      
      {/* Overlay for menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={handleMenuClose}
        />
      )}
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
