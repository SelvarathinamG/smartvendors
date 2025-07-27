import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Package, AlertTriangle, CheckCircle, TrendingUp, Calculator } from "lucide-react";

interface InventoryItem {
  id: string;
  name: string;
  currentStock: number;
  requiredStock: number;
  unit: string;
  category: "vegetables" | "spices" | "grains" | "dairy" | "oil";
  priority: "high" | "medium" | "low";
  costPerUnit: number;
  recipes: string[];
}

interface RecipeRatio {
  [key: string]: { [ingredient: string]: number };
}

export const InventoryManager = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [expectedSales, setExpectedSales] = useState(150); // From demand predictor

  // Recipe ratios for popular street food items
  const recipeRatios: RecipeRatio = {
    "Vada Pav": { "potato": 0.5, "gram_flour": 0.1, "oil": 0.05, "spices": 0.02 },
    "Pani Puri": { "semolina": 0.08, "tamarind": 0.03, "spices": 0.01, "oil": 0.02 },
    "Bhel Puri": { "puffed_rice": 0.1, "onion": 0.05, "tomato": 0.05, "chutneys": 0.03 },
    "Samosa": { "flour": 0.1, "potato": 0.4, "peas": 0.1, "oil": 0.1, "spices": 0.02 },
    "Dosa": { "rice": 0.15, "urad_dal": 0.05, "oil": 0.02, "coconut": 0.03 },
    "Idli": { "rice": 0.12, "urad_dal": 0.08, "oil": 0.01 },
    "Pakoda": { "gram_flour": 0.12, "onion": 0.2, "oil": 0.08, "spices": 0.02 }
  };

  const mockInventory: InventoryItem[] = [
    {
      id: "1", name: "Potatoes", currentStock: 15, requiredStock: 0, unit: "kg",
      category: "vegetables", priority: "high", costPerUnit: 25, recipes: ["Vada Pav", "Samosa"]
    },
    {
      id: "2", name: "Gram Flour", currentStock: 2, requiredStock: 0, unit: "kg", 
      category: "grains", priority: "high", costPerUnit: 60, recipes: ["Vada Pav", "Pakoda"]
    },
    {
      id: "3", name: "Rice", currentStock: 8, requiredStock: 0, unit: "kg",
      category: "grains", priority: "medium", costPerUnit: 45, recipes: ["Dosa", "Idli"]
    },
    {
      id: "4", name: "Cooking Oil", currentStock: 3, requiredStock: 0, unit: "L",
      category: "oil", priority: "high", costPerUnit: 120, recipes: ["Vada Pav", "Samosa", "Pakoda"]
    },
    {
      id: "5", name: "Onions", currentStock: 5, requiredStock: 0, unit: "kg",
      category: "vegetables", priority: "medium", costPerUnit: 30, recipes: ["Bhel Puri", "Pakoda"]
    },
    {
      id: "6", name: "Urad Dal", currentStock: 1, requiredStock: 0, unit: "kg",
      category: "grains", priority: "medium", costPerUnit: 80, recipes: ["Dosa", "Idli"]
    },
    {
      id: "7", name: "Spice Mix", currentStock: 0.5, requiredStock: 0, unit: "kg",
      category: "spices", priority: "high", costPerUnit: 200, recipes: ["Vada Pav", "Samosa", "Pakoda"]
    },
    {
      id: "8", name: "Puffed Rice", currentStock: 2, requiredStock: 0, unit: "kg",
      category: "grains", priority: "low", costPerUnit: 35, recipes: ["Bhel Puri"]
    }
  ];

  // AI calculation for required stock based on expected sales
  const calculateRequiredStock = (sales: number) => {
    const updatedInventory = mockInventory.map(item => {
      let totalRequired = 0;
      
      // Calculate requirement based on recipe ratios
      item.recipes.forEach(recipe => {
        const recipeRatio = recipeRatios[recipe];
        const itemKey = item.name.toLowerCase().replace(' ', '_');
        
        if (recipeRatio && recipeRatio[itemKey]) {
          // Estimate 30% of sales for each popular recipe
          const recipePortionOfSales = sales * 0.3;
          totalRequired += recipePortionOfSales * recipeRatio[itemKey];
        }
      });

      // Add 20% buffer for safety
      totalRequired = Math.ceil(totalRequired * 1.2);
      
      // Set priority based on shortage
      let priority: "high" | "medium" | "low" = "low";
      const shortage = totalRequired - item.currentStock;
      
      if (shortage > totalRequired * 0.5) priority = "high";
      else if (shortage > 0) priority = "medium";

      return {
        ...item,
        requiredStock: totalRequired,
        priority
      };
    });

    return updatedInventory;
  };

  const runCalculation = async () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const calculated = calculateRequiredStock(expectedSales);
      setInventory(calculated);
      setIsCalculating(false);
    }, 2000);
  };

  useEffect(() => {
    runCalculation();
  }, [expectedSales]);

  const getStockStatus = (item: InventoryItem) => {
    const shortage = item.requiredStock - item.currentStock;
    if (shortage <= 0) return { status: "sufficient", color: "success", icon: CheckCircle };
    if (shortage > item.requiredStock * 0.5) return { status: "critical", color: "destructive", icon: AlertTriangle };
    return { status: "low", color: "warning", icon: Package };
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive/20 text-destructive border-destructive/30";
      case "medium": return "bg-warning/20 text-warning border-warning/30";
      case "low": return "bg-success/20 text-success border-success/30";
      default: return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  const totalShortage = inventory.reduce((acc, item) => {
    const shortage = Math.max(0, item.requiredStock - item.currentStock);
    return acc + (shortage * item.costPerUnit);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/20">
          <Calculator className="h-5 w-5 text-primary mx-auto mb-2" />
          <p className="text-lg font-bold text-primary">{expectedSales}</p>
          <p className="text-xs text-muted-foreground">Expected Sales</p>
        </div>
        <div className="text-center p-3 bg-warning/10 rounded-lg border border-warning/20">
          <Package className="h-5 w-5 text-warning mx-auto mb-2" />
          <p className="text-lg font-bold text-warning">{inventory.filter(i => getStockStatus(i).status !== "sufficient").length}</p>
          <p className="text-xs text-muted-foreground">Items Needed</p>
        </div>
        <div className="text-center p-3 bg-destructive/10 rounded-lg border border-destructive/20">
          <TrendingUp className="h-5 w-5 text-destructive mx-auto mb-2" />
          <p className="text-lg font-bold text-destructive">₹{totalShortage}</p>
          <p className="text-xs text-muted-foreground">Total Cost</p>
        </div>
      </div>

      {/* Calculation Status */}
      {isCalculating ? (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            <p className="text-foreground">Calculating optimal stock levels...</p>
          </div>
          <Progress value={80} className="w-full" />
        </div>
      ) : (
        /* Inventory List */
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground">Smart Stock Analysis</h4>
          {inventory.map((item) => {
            const stockStatus = getStockStatus(item);
            const shortage = Math.max(0, item.requiredStock - item.currentStock);
            const stockPercentage = item.requiredStock > 0 ? (item.currentStock / item.requiredStock) * 100 : 100;
            
            return (
              <Card key={item.id} className="p-3 bg-muted/5 border-muted/20">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <stockStatus.icon className={`h-4 w-4 text-${stockStatus.color}`} />
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Used in: {item.recipes.join(", ")}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getPriorityColor(item.priority)}>
                      {item.priority} priority
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-3 mb-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current</p>
                    <p className="font-semibold text-foreground">{item.currentStock} {item.unit}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Required</p>
                    <p className="font-semibold text-foreground">{item.requiredStock} {item.unit}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Need</p>
                    <p className={`font-semibold ${shortage > 0 ? 'text-destructive' : 'text-success'}`}>
                      {shortage > 0 ? `+${shortage}` : '✓'} {item.unit}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Stock Level</span>
                    <span className={`font-medium ${stockPercentage < 50 ? 'text-destructive' : stockPercentage < 80 ? 'text-warning' : 'text-success'}`}>
                      {Math.round(stockPercentage)}%
                    </span>
                  </div>
                  <Progress 
                    value={Math.min(stockPercentage, 100)} 
                    className="h-2"
                  />
                  {shortage > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Cost to fulfill: ₹{Math.round(shortage * item.costPerUnit)}
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Recalculate Button */}
      <Button 
        onClick={runCalculation}
        disabled={isCalculating}
        className="w-full bg-gradient-primary hover:shadow-glow transition-all"
      >
        {isCalculating ? "Calculating..." : "Recalculate Stock Needs"}
      </Button>
    </div>
  );
};