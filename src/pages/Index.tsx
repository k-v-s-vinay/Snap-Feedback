import { useState } from "react";
import { FeedbackForm } from "@/components/feedback-form";
import { AdminLogin } from "@/components/admin-login";
import { AdminDashboard } from "@/components/admin-dashboard";
import { Navigation } from "@/components/navigation";

const Index = () => {
  const [currentView, setCurrentView] = useState<"feedback" | "admin" | "dashboard">("feedback");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setCurrentView("feedback");
  };

  const handleViewChange = (view: "feedback" | "admin" | "dashboard") => {
    if (view === "admin" && !isAdminLoggedIn) {
      setCurrentView("admin");
    } else if (view === "dashboard" && isAdminLoggedIn) {
      setCurrentView("dashboard");
    } else if (view === "feedback") {
      setCurrentView("feedback");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        currentView={currentView}
        onViewChange={handleViewChange}
        onLogout={isAdminLoggedIn ? handleLogout : undefined}
        isAdmin={isAdminLoggedIn}
      />
      
      <main className="py-8">
        {currentView === "feedback" && (
          <div className="flex items-center justify-center min-h-[calc(100vh-120px)] p-6">
            <FeedbackForm />
          </div>
        )}
        
        {currentView === "admin" && !isAdminLoggedIn && (
          <AdminLogin onLogin={handleAdminLogin} />
        )}
        
        {currentView === "dashboard" && isAdminLoggedIn && (
          <AdminDashboard />
        )}
      </main>
    </div>
  );
};

export default Index;
