import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Clock, Star, TrendingUp, Users } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";

interface LocationData {
  id: string;
  name: string;
  crowdLevel: "Low" | "Medium" | "High" | "Peak";
  expectedFootfall: number;
  avgIncome: string;
  competition: number;
  rating: number;
  distance: string;
  bestTime: string;
  tags: string[];
}

export const CrowdSense = () => {
  const { weather } = useWeather();
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  // Mock crowd data for Mumbai locations
  const mockLocations: LocationData[] = [
    {
      id: "1",
      name: "Bandra Station East",
      crowdLevel: "Peak",
      expectedFootfall: 2500,
      avgIncome: "₹25-40K",
      competition: 3,
      rating: 4.8,
      distance: "2.3 km",
      bestTime: "17:00-21:00",
      tags: ["Office Workers", "Students", "High Traffic"]
    },
    {
      id: "2", 
      name: "Linking Road Market",
      crowdLevel: "High",
      expectedFootfall: 1800,
      avgIncome: "₹30-50K",
      competition: 7,
      rating: 4.2,
      distance: "1.8 km",
      bestTime: "14:00-19:00",
      tags: ["Shoppers", "Weekend Rush", "Tourists"]
    },
    {
      id: "3",
      name: "Carter Road Promenade", 
      crowdLevel: "Medium",
      expectedFootfall: 1200,
      avgIncome: "₹40-80K",
      competition: 2,
      rating: 4.6,
      distance: "3.1 km",
      bestTime: "18:00-22:00",
      tags: ["Families", "Evening Walkers", "Premium"]
    },
    {
      id: "4",
      name: "Hill Road Junction",
      crowdLevel: "High",
      expectedFootfall: 2100,
      avgIncome: "₹20-35K",
      competition: 5,
      rating: 4.3,
      distance: "1.2 km", 
      bestTime: "12:00-15:00",
      tags: ["College Students", "Lunch Rush", "Budget"]
    }
  ];

  const scanCrowdData = async () => {
    setIsScanning(true);
    
    // Simulate AI crowd analysis with weather adjustments
    setTimeout(() => {
      let adjustedLocations = [...mockLocations];
      
      // Apply weather-based crowd adjustments
      if (weather) {
        adjustedLocations = adjustedLocations.map(location => {
          let adjustedFootfall = location.expectedFootfall;
          let adjustedCrowdLevel = location.crowdLevel;
          
          // Weather impact on crowd levels
          if (weather.condition === "Rain" || weather.condition === "Drizzle" || weather.condition === "Thunderstorm") {
            // Rainy weather - reduce outdoor crowds, increase covered areas
            if (location.tags.includes("Evening Walkers") || location.tags.includes("Weekend Rush")) {
              adjustedFootfall = Math.floor(adjustedFootfall * 0.6);
              adjustedCrowdLevel = adjustedFootfall > 1500 ? "High" : adjustedFootfall > 1000 ? "Medium" : "Low";
            } else if (location.tags.includes("Office Workers") || location.name.includes("Station")) {
              // Covered areas get more traffic
              adjustedFootfall = Math.floor(adjustedFootfall * 1.2);
              adjustedCrowdLevel = adjustedFootfall > 2000 ? "Peak" : "High";
            }
          } else if ((weather.condition === "Clear" || weather.condition === "Sunny") && weather.temperature > 30) {
            // Hot weather - people seek cooler areas
            if (location.tags.includes("Evening Walkers") || location.name.includes("Promenade")) {
              adjustedFootfall = Math.floor(adjustedFootfall * 0.7);
              adjustedCrowdLevel = adjustedFootfall > 1500 ? "High" : "Medium";
            }
          } else if (weather.condition === "Clouds" && weather.temperature > 20 && weather.temperature < 30) {
            // Pleasant weather - increase outdoor activity
            if (location.tags.includes("Evening Walkers") || location.tags.includes("Weekend Rush")) {
              adjustedFootfall = Math.floor(adjustedFootfall * 1.3);
              adjustedCrowdLevel = adjustedFootfall > 2000 ? "Peak" : "High";
            }
          }
          
          return {
            ...location,
            expectedFootfall: adjustedFootfall,
            crowdLevel: adjustedCrowdLevel as LocationData["crowdLevel"]
          };
        });
      }
      
      const shuffled = adjustedLocations.sort(() => Math.random() - 0.5);
      setLocations(shuffled);
      setSelectedLocation(shuffled[0]);
      setIsScanning(false);
    }, 3000);
  };

  useEffect(() => {
    scanCrowdData();
  }, []);

  const getCrowdColor = (level: LocationData["crowdLevel"]) => {
    switch (level) {
      case "Peak": return "text-warning";
      case "High": return "text-success";
      case "Medium": return "text-info";
      case "Low": return "text-muted-foreground";
    }
  };

  const getCrowdBadgeVariant = (level: LocationData["crowdLevel"]) => {
    switch (level) {
      case "Peak": return "bg-warning/20 text-warning border-warning/30";
      case "High": return "bg-success/20 text-success border-success/30";
      case "Medium": return "bg-info/20 text-info border-info/30";
      case "Low": return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Scanning Status */}
      {isScanning ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
            <p className="text-foreground">Scanning crowd patterns...</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            <div>• Analyzing foot traffic</div>
            <div>• Checking competition density</div>
            <div>• Measuring purchase power</div>
            <div>• Calculating optimal spots</div>
          </div>
        </div>
      ) : (
        <>
          {/* Top Recommendation */}
          {selectedLocation && (
            <Card className="bg-gradient-success/10 border-success/30 p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <MapPin className="h-5 w-5 text-success" />
                    <h3 className="font-bold text-foreground">{selectedLocation.name}</h3>
                    <Badge className={getCrowdBadgeVariant(selectedLocation.crowdLevel)}>
                      {selectedLocation.crowdLevel} Traffic
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Navigation className="h-4 w-4 mr-1" />
                      {selectedLocation.distance}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {selectedLocation.bestTime}
                    </span>
                    <span className="flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      {selectedLocation.rating}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-success">{selectedLocation.expectedFootfall}</p>
                  <p className="text-sm text-muted-foreground">people/day</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Income</p>
                  <p className="font-semibold text-foreground">{selectedLocation.avgIncome}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Competition</p>
                  <p className="font-semibold text-foreground">{selectedLocation.competition} vendors nearby</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {selectedLocation.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs bg-background/50">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          )}

          {/* Alternative Locations */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">Alternative Locations</h4>
            <div className="space-y-3">
              {locations.slice(1).map((location) => (
                <Card 
                  key={location.id}
                  className="p-3 cursor-pointer transition-all hover:bg-muted/10 hover:border-secondary/30"
                  onClick={() => setSelectedLocation(location)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <MapPin className={`h-4 w-4 ${getCrowdColor(location.crowdLevel)}`} />
                        <span className="font-medium text-foreground">{location.name}</span>
                        <Badge variant="outline" className={`text-xs ${getCrowdBadgeVariant(location.crowdLevel)}`}>
                          {location.crowdLevel}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                        <span>{location.distance}</span>
                        <span>{location.expectedFootfall} people</span>
                        <span>★ {location.rating}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <TrendingUp className="h-4 w-4 text-success ml-auto mb-1" />
                      <p className="text-xs text-muted-foreground">{location.competition} competitors</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Rescan Button */}
      <Button 
        onClick={scanCrowdData}
        disabled={isScanning}
        className="w-full bg-gradient-primary hover:shadow-glow transition-all"
      >
        {isScanning ? "Scanning..." : "Rescan Locations"}
      </Button>

      {/* Map Integration Note */}
      <div className="text-center p-3 bg-muted/10 rounded-lg border border-muted/20">
        <MapPin className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
        <p className="text-sm text-muted-foreground">
          Interactive map with real-time crowd data coming soon
        </p>
      </div>
    </div>
  );
};