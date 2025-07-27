import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DemandPredictor } from "./DemandPredictor";
import { CrowdSense } from "./CrowdSense";
import { InventoryManager } from "./InventoryManager";
import { ShoppingList } from "./ShoppingList";
import { Brain, MapPin, Package, ShoppingCart, TrendingUp, Zap } from "lucide-react";

export const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Zap className="h-10 w-10 text-primary animate-pulse-glow" />
              <div className="absolute inset-0 bg-gradient-ai rounded-full opacity-20 animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                SmartVendor.AI
              </h1>
              <p className="text-muted-foreground text-lg">CrowdSense Engine • Street Food Intelligence</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="bg-gradient-ai text-background border-ai">
              <Brain className="h-4 w-4 mr-2" />
              AI Active
            </Badge>
            <Badge variant="outline" className="bg-gradient-success text-background border-success">
              <TrendingUp className="h-4 w-4 mr-2" />
              Profitable
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Demand Prediction */}
        <Card className="bg-gradient-card border-primary/20 shadow-card transition-all duration-300 hover:shadow-glow">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">AI Demand Predictor</h2>
                <p className="text-muted-foreground">Weather-based sales forecasting</p>
              </div>
            </div>
            <DemandPredictor />
          </div>
        </Card>

        {/* CrowdSense Location Intelligence */}
        <Card className="bg-gradient-card border-secondary/20 shadow-card transition-all duration-300 hover:shadow-glow">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-secondary/20 rounded-lg">
                <MapPin className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">CrowdSense Engine</h2>
                <p className="text-muted-foreground">Optimal location intelligence</p>
              </div>
            </div>
            <CrowdSense />
          </div>
        </Card>

        {/* Smart Inventory */}
        <Card className="bg-gradient-card border-accent/20 shadow-card transition-all duration-300 hover:shadow-glow">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-accent/20 rounded-lg">
                <Package className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Smart Inventory</h2>
                <p className="text-muted-foreground">AI-optimized stock levels</p>
              </div>
            </div>
            <InventoryManager />
          </div>
        </Card>

        {/* Shopping List Generator */}
        <Card className="bg-gradient-card border-warning/20 shadow-card transition-all duration-300 hover:shadow-glow">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-warning/20 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-warning" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Smart Shopping</h2>
                <p className="text-muted-foreground">Auto-generated purchase lists</p>
              </div>
            </div>
            <ShoppingList />
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center">
        <p className="text-muted-foreground">
          Powered by AI • Built for Indian Street Food Vendors • 
          <span className="bg-gradient-ai bg-clip-text text-transparent font-semibold"> CrowdSense Technology</span>
        </p>
      </footer>
    </div>
  );
};