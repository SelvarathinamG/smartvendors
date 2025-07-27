import { Dashboard } from "@/components/Dashboard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const DashboardPage = () => {
  return (
    <div className="relative">
      {/* Back button overlay */}
      <div className="absolute top-6 left-6 z-10">
        <Link to="/">
          <Button variant="outline" size="sm" className="bg-background/80 backdrop-blur-sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Navigation
          </Button>
        </Link>
      </div>
      
      {/* Dashboard content */}
      <Dashboard />
    </div>
  );
};

export default DashboardPage;