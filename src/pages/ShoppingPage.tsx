import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingList } from "@/components/ShoppingList";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const ShoppingPage = () => {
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
            <div className="p-2 bg-warning/20 rounded-lg">
              <ShoppingCart className="h-8 w-8 text-warning" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-warning bg-clip-text text-transparent">
                Smart Shopping
              </h1>
              <p className="text-muted-foreground text-lg">Auto-generated purchase lists based on demand</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-card border-warning/20 shadow-card">
          <div className="p-8">
            <ShoppingList />
          </div>
        </Card>
      </div>

      {/* Quick Navigation */}
      <div className="mt-8 flex justify-center space-x-4">
        <Link to="/inventory">
          <Button variant="outline" size="sm">Previous: Smart Inventory</Button>
        </Link>
        <Link to="/demand-predictor">
          <Button variant="outline" size="sm">Next: Demand Predictor</Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="outline" size="sm">View Dashboard</Button>
        </Link>
      </div>
    </div>
  );
};

export default ShoppingPage;