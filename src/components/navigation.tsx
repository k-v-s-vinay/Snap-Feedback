import { Button } from "@/components/ui/button";
import { MessageSquare, BarChart3, LogOut, Home } from "lucide-react";

interface NavigationProps {
  currentView: "feedback" | "admin" | "dashboard";
  onViewChange: (view: "feedback" | "admin" | "dashboard") => void;
  onLogout?: () => void;
  isAdmin?: boolean;
}

export function Navigation({ currentView, onViewChange, onLogout, isAdmin }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Snap Feedback
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={currentView === "feedback" ? "default" : "ghost"}
              onClick={() => onViewChange("feedback")}
              className="flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Feedback Form
            </Button>
            
            <Button
              variant={currentView === "admin" ? "default" : "ghost"}
              onClick={() => onViewChange("admin")}
              className="flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Admin
            </Button>
            
            {isAdmin && onLogout && (
              <Button
                variant="outline"
                onClick={onLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}