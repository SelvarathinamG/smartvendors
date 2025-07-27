import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CrowdSense } from "@/components/CrowdSense";
import { MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const CrowdSensePage = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="p-2 bg-secondary/20 rounded-lg">
              <MapPin className="h-8 w-8 text-secondary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-secondary bg-clip-text text-transparent">
                CrowdSense Engine
              </h1>
              <p className="text-muted-foreground text-lg">Optimal location intelligence for maximum profits</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-card border-secondary/20 shadow-card">
          <div className="p-8">
            <CrowdSense />
          </div>
        </Card>
      </div>

      {/* Quick Navigation */}
      <div className="mt-8 flex justify-center space-x-4">
        <Link to="/demand-predictor">
          <Button variant="outline" size="sm">Previous: Demand Predictor</Button>
        </Link>
        <Link to="/inventory">
          <Button variant="outline" size="sm">Next: Smart Inventory</Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="outline" size="sm">View Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default CrowdSensePage;