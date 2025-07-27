import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DemandPredictor } from "@/components/DemandPredictor";
import { Brain, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const DemandPredictorPage = () => {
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
            <div className="p-2 bg-primary/20 rounded-lg">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                AI Demand Predictor
              </h1>
              <p className="text-muted-foreground text-lg">Weather-based sales forecasting with real-time analysis</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-card border-primary/20 shadow-card">
          <div className="p-8">
            <DemandPredictor />
          </div>
        </Card>
      </div>

      {/* Quick Navigation */}
      <div className="mt-8 flex justify-center space-x-4">
        <Link to="/crowdsense">
          <Button variant="outline" size="sm">Next: CrowdSense Engine</Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="outline" size="sm">View Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default DemandPredictorPage;