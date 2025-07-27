import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ShoppingCart, MapPin, IndianRupee, Clock, Store } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";

interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  priority: "high" | "medium" | "low";
  category: "vegetables" | "spices" | "grains" | "dairy" | "oil";
  bestMarkets: string[];
  checked: boolean;
}

interface MarketData {
  name: string;
  distance: string;
  priceRating: "Budget" | "Medium" | "Premium";
  openHours: string;
  specialties: string[];
}

export const ShoppingList = () => {
  const { weather } = useWeather();
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [recommendedMarkets, setRecommendedMarkets] = useState<MarketData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock shopping data based on inventory calculations
  const generateShoppingList = () => {
    const mockItems: ShoppingItem[] = [
      {
        id: "1", name: "Potatoes", quantity: 10, unit: "kg", estimatedPrice: 250,
        priority: "high", category: "vegetables", bestMarkets: ["Dadar Market", "Crawford Market"], checked: false
      },
      {
        id: "2", name: "Gram Flour", quantity: 5, unit: "kg", estimatedPrice: 300,
        priority: "high", category: "grains", bestMarkets: ["Crawford Market", "Null Bazaar"], checked: false
      },
      {
        id: "3", name: "Cooking Oil", quantity: 2, unit: "L", estimatedPrice: 240,
        priority: "high", category: "oil", bestMarkets: ["Local Grocery", "Wholesale Market"], checked: false
      },
      {
        id: "4", name: "Onions", quantity: 3, unit: "kg", estimatedPrice: 90,
        priority: "medium", category: "vegetables", bestMarkets: ["Dadar Market", "Local Vendor"], checked: false
      },
      {
        id: "5", name: "Spice Mix", quantity: 1, unit: "kg", estimatedPrice: 200,
        priority: "high", category: "spices", bestMarkets: ["Crawford Market", "Spice Bazaar"], checked: false
      },
      {
        id: "6", name: "Urad Dal", quantity: 2, unit: "kg", estimatedPrice: 160,
        priority: "medium", category: "grains", bestMarkets: ["Null Bazaar", "Local Grocery"], checked: false
      },
      {
        id: "7", name: "Tomatoes", quantity: 2, unit: "kg", estimatedPrice: 60,
        priority: "low", category: "vegetables", bestMarkets: ["Dadar Market", "Local Vendor"], checked: false
      },
      {
        id: "8", name: "Green Chilies", quantity: 0.5, unit: "kg", estimatedPrice: 40,
        priority: "medium", category: "vegetables", bestMarkets: ["Any Local Market"], checked: false
      }
    ];

    return mockItems;
  };

  const mockMarkets: MarketData[] = [
    {
      name: "Crawford Market",
      distance: "4.2 km",
      priceRating: "Budget",
      openHours: "6:00 AM - 10:00 PM",
      specialties: ["Spices", "Grains", "Wholesale"]
    },
    {
      name: "Dadar Vegetable Market", 
      distance: "2.8 km",
      priceRating: "Budget",
      openHours: "5:00 AM - 12:00 PM",
      specialties: ["Fresh Vegetables", "Bulk Purchase"]
    },
    {
      name: "Null Bazaar",
      distance: "3.5 km", 
      priceRating: "Medium",
      openHours: "7:00 AM - 9:00 PM",
      specialties: ["Pulses", "Dry Goods", "Grains"]
    },
    {
      name: "Local Grocery Store",
      distance: "0.8 km",
      priceRating: "Premium", 
      openHours: "8:00 AM - 10:00 PM",
      specialties: ["Convenience", "Quick Shopping"]
    }
  ];

  const generateList = async () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const items = generateShoppingList();
      let adjustedMarkets = [...mockMarkets];
      
      // Apply weather-based market recommendations
      if (weather) {
        adjustedMarkets = adjustedMarkets.map(market => {
          let adjustedMarket = { ...market };
          
          // Weather-based adjustments
          if (weather.condition === "Rain" || weather.condition === "Drizzle" || weather.condition === "Thunderstorm") {
            // Rainy weather - prefer covered markets
            if (market.name.includes("Crawford") || market.name.includes("Grocery")) {
              adjustedMarket.specialties = [...market.specialties, "Covered Shopping", "Rain Protected"];
            }
            
            // Adjust distances for weather
            if (market.name === "Local Grocery Store") {
              adjustedMarket.distance = "0.6 km"; // Prefer closer locations
            }
          } else if ((weather.condition === "Clear" || weather.condition === "Sunny") && weather.temperature > 30) {
            // Hot weather - early morning markets preferred
            if (market.name.includes("Dadar")) {
              adjustedMarket.openHours = "5:00 AM - 11:00 AM (Early closing due to heat)";
              adjustedMarket.specialties = [...market.specialties, "Early Morning Fresh"];
            }
            
            if (market.name === "Local Grocery Store") {
              adjustedMarket.specialties = [...market.specialties, "AC Shopping", "Cool Environment"];
            }
          } else if (weather.condition === "Clouds" && weather.temperature > 20 && weather.temperature < 30) {
            // Pleasant weather - all markets optimal
            adjustedMarket.specialties = [...market.specialties, "Perfect Weather Shopping"];
          }
          
          return adjustedMarket;
        });
        
        // Sort markets by weather suitability
        adjustedMarkets.sort((a, b) => {
          if (weather.condition === "Rain" || weather.condition === "Drizzle") {
            // Prioritize covered/indoor markets
            if (a.specialties.includes("Covered Shopping") && !b.specialties.includes("Covered Shopping")) return -1;
            if (!a.specialties.includes("Covered Shopping") && b.specialties.includes("Covered Shopping")) return 1;
          }
          
          if (weather.temperature > 30) {
            // Prioritize AC/cool environments
            if (a.specialties.includes("AC Shopping") && !b.specialties.includes("AC Shopping")) return -1;
            if (!a.specialties.includes("AC Shopping") && b.specialties.includes("AC Shopping")) return 1;
          }
          
          return 0;
        });
      }
      
      setShoppingList(items);
      setRecommendedMarkets(adjustedMarkets);
      setIsGenerating(false);
    }, 1500);
  };

  useEffect(() => {
    generateList();
  }, []);

  const toggleItemCheck = (id: string) => {
    setShoppingList(prev => 
      prev.map(item => 
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const totalCost = shoppingList.reduce((acc, item) => acc + item.estimatedPrice, 0);
  const checkedItems = shoppingList.filter(item => item.checked).length;
  const priorityItems = shoppingList.filter(item => item.priority === "high").length;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive/20 text-destructive border-destructive/30";
      case "medium": return "bg-warning/20 text-warning border-warning/30"; 
      case "low": return "bg-success/20 text-success border-success/30";
      default: return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  const getPriceRatingColor = (rating: string) => {
    switch (rating) {
      case "Budget": return "text-success";
      case "Medium": return "text-warning";
      case "Premium": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-warning/10 rounded-lg border border-warning/20">
          <ShoppingCart className="h-5 w-5 text-warning mx-auto mb-2" />
          <p className="text-lg font-bold text-warning">{shoppingList.length}</p>
          <p className="text-xs text-muted-foreground">Total Items</p>
        </div>
        <div className="text-center p-3 bg-destructive/10 rounded-lg border border-destructive/20">
          <IndianRupee className="h-5 w-5 text-destructive mx-auto mb-2" />
          <p className="text-lg font-bold text-destructive">₹{totalCost}</p>
          <p className="text-xs text-muted-foreground">Est. Cost</p>
        </div>
        <div className="text-center p-3 bg-success/10 rounded-lg border border-success/20">
          <Clock className="h-5 w-5 text-success mx-auto mb-2" />
          <p className="text-lg font-bold text-success">{checkedItems}/{shoppingList.length}</p>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
      </div>

      {isGenerating ? (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full animate-pulse"></div>
            <p className="text-foreground">Generating smart shopping list...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Priority Items Alert */}
          {priorityItems > 0 && (
            <Card className="bg-destructive/10 border-destructive/30 p-3">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-destructive" />
                <div>
                  <p className="font-semibold text-destructive">Urgent Items!</p>
                  <p className="text-sm text-muted-foreground">
                    {priorityItems} high-priority items need immediate purchase
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Shopping List */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Shopping List</h4>
            {shoppingList.map((item) => (
              <Card key={item.id} className={`p-3 transition-all ${item.checked ? 'bg-success/5 border-success/20 opacity-75' : 'bg-muted/5 border-muted/20'}`}>
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    checked={item.checked}
                    onCheckedChange={() => toggleItemCheck(item.id)}
                    className="data-[state=checked]:bg-success data-[state=checked]:border-success"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span className={`font-medium ${item.checked ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {item.name}
                        </span>
                        <Badge className={getPriorityColor(item.priority)}>
                          {item.priority}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">₹{item.estimatedPrice}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="text-muted-foreground">
                        Quantity: {item.quantity} {item.unit}
                      </div>
                      <div className="text-muted-foreground">
                        Best: {item.bestMarkets[0]}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Recommended Markets */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-foreground">Recommended Markets</h4>
              {weather && (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs">
                  Weather Optimized
                </Badge>
              )}
            </div>
            {recommendedMarkets.map((market, index) => (
              <Card key={index} className="p-3 bg-muted/5 border-muted/20">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Store className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{market.name}</p>
                      <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {market.distance}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {market.openHours}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge className={`${getPriceRatingColor(market.priceRating)}`}>
                    {market.priceRating}
                  </Badge>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {market.specialties.map((specialty, idx) => (
                    <Badge 
                      key={idx} 
                      variant="outline" 
                      className={`text-xs ${
                        specialty.includes("Weather") || specialty.includes("Covered") || specialty.includes("AC") || specialty.includes("Rain")
                          ? "bg-warning/20 text-warning border-warning/30"
                          : "bg-background/50"
                      }`}
                    >
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Generate New List Button */}
      <Button 
        onClick={generateList}
        disabled={isGenerating}
        className="w-full bg-gradient-primary hover:shadow-glow transition-all"
      >
        {isGenerating ? "Generating..." : "Regenerate Shopping List"}
      </Button>
    </div>
  );
};