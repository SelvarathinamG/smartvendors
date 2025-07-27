import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InventoryManager } from "@/components/InventoryManager";
import { Package, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const InventoryPage = () => {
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
            <div className="p-2 bg-accent/20 rounded-lg">
              <Package className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                Smart Inventory
              </h1>
              <p className="text-muted-foreground text-lg">AI-optimized stock levels and shortage predictions</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-card border-accent/20 shadow-card">
          <div className="p-8">
            <InventoryManager />
          </div>
        </Card>
      </div>

      {/* Quick Navigation */}
      <div className="mt-8 flex justify-center space-x-4">
        <Link to="/crowdsense">
          <Button variant="outline" size="sm">Previous: CrowdSense Engine</Button>
        </Link>
        <Link to="/shopping">
          <Button variant="outline" size="sm">Next: Smart Shopping</Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="outline" size="sm">View Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default InventoryPage;