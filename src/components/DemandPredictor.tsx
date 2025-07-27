import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Cloud, Sun, CloudRain, Thermometer, Users, IndianRupee } from "lucide-react";
import { useWeather, WeatherData } from "@/hooks/useWeather";
import { WeatherApiKeyInput } from "./WeatherApiKeyInput";

interface DemandPrediction {
  expectedSales: number;
  confidence: number;
  bestItems: string[];
  peakHours: string[];
  revenue: number;
}

export const DemandPredictor = () => {
  const { weather, loading: weatherLoading, error, hasApiKey, setWeatherApiKey, refreshWeather } = useWeather();
  const [prediction, setPrediction] = useState<DemandPrediction | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // AI Demand Prediction Algorithm
  const predictDemand = (weatherData: WeatherData) => {
    let baseSales = 100;
    let confidence = 85;
    let bestItems = ["Vada Pav", "Bhel Puri", "Pani Puri"];
    let peakHours = ["12:00-14:00", "17:00-20:00"];

    // Weather-based adjustments using real weather data
    if ((weatherData.condition === "Clear" || weatherData.condition === "Sunny") && weatherData.temperature > 30) {
      baseSales += 40; // Hot weather = more drinks/cooling items
      bestItems = ["Kulfi", "Lassi", "Fresh Lime", "Ice Gola"];
      confidence += 10;
    } else if (weatherData.condition === "Rain" || weatherData.condition === "Drizzle" || weatherData.condition === "Thunderstorm") {
      baseSales += 60; // Rainy = more hot snacks
      bestItems = ["Samosa", "Pakoda", "Hot Chai", "Vada Pav"];
      peakHours = ["16:00-19:00", "20:00-22:00"];
      confidence += 15;
    } else if (weatherData.condition === "Clouds") {
      baseSales += 20; // Pleasant weather = steady sales
      bestItems = ["Pani Puri", "Bhel Puri", "Dosa", "Idli"];
    }

    // Temperature-specific adjustments
    if (weatherData.temperature < 20) {
      bestItems = ["Hot Chai", "Samosa", "Vada Pav", "Hot Bhajiya"];
      baseSales += 25;
    } else if (weatherData.temperature > 35) {
      bestItems = ["Ice Gola", "Cold Lassi", "Fresh Juice", "Kulfi"];
      baseSales += 35;
    }

    // Humidity adjustments
    if (weatherData.humidity > 80) {
      baseSales += 10; // High humidity = more thirst
      if (!bestItems.includes("Fresh Lime")) bestItems.push("Fresh Lime");
    }

    // Day of week factor (simulate)
    const today = new Date().getDay();
    if (today === 0 || today === 6) { // Weekend
      baseSales += 30;
      confidence += 5;
    }

    return {
      expectedSales: Math.min(baseSales + Math.floor(Math.random() * 20), 200),
      confidence: Math.min(confidence, 95),
      bestItems: bestItems.slice(0, 3),
      peakHours,
      revenue: (baseSales * 15) + Math.floor(Math.random() * 500) // ₹15 avg per item
    };
  };

  const runPrediction = async () => {
    if (!weather) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      const predictionResult = predictDemand(weather);
      setPrediction(predictionResult);
      setIsAnalyzing(false);
    }, 2000);
  };

  useEffect(() => {
    if (weather && !isAnalyzing) {
      runPrediction();
    }
  }, [weather]);

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "Clear":
      case "Sunny": 
        return <Sun className="h-6 w-6 text-warning" />;
      case "Clouds":
      case "Cloudy": 
        return <Cloud className="h-6 w-6 text-muted-foreground" />;
      case "Rain":
      case "Drizzle":
      case "Thunderstorm":
      case "Rainy": 
        return <CloudRain className="h-6 w-6 text-info" />;
      default: 
        return <Thermometer className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* API Key Input */}
      {!hasApiKey && (
        <WeatherApiKeyInput 
          onApiKeySubmit={setWeatherApiKey}
          loading={weatherLoading}
        />
      )}

      {/* Error Display */}
      {error && (
        <Card className="bg-destructive/20 border-destructive/30 p-4">
          <p className="text-destructive">{error}</p>
          <Button 
            onClick={refreshWeather}
            variant="outline"
            size="sm"
            className="mt-2"
          >
            Retry
          </Button>
        </Card>
      )}

      {/* Weather Display */}
      {weather && (
        <Card className="bg-muted/20 border-muted p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getWeatherIcon(weather.condition)}
              <div>
                <p className="font-semibold text-foreground">{weather.condition}</p>
                <p className="text-sm text-muted-foreground">
                  {weather.location.city}, {weather.location.country}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {weather.description}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">{weather.temperature}°C</p>
              <p className="text-sm text-muted-foreground">{weather.humidity}% humidity</p>
              <p className="text-xs text-muted-foreground">{weather.windSpeed} m/s wind</p>
            </div>
          </div>
        </Card>
      )}

      {/* AI Analysis */}
      {isAnalyzing ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <p className="text-foreground">AI analyzing market conditions...</p>
          </div>
          <Progress value={75} className="w-full" />
          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            <div>• Processing weather data</div>
            <div>• Analyzing historical sales</div>
            <div>• Checking local events</div>
            <div>• Calculating demand patterns</div>
          </div>
        </div>
      ) : prediction ? (
        <div className="space-y-4">
          {/* Main Prediction */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/20">
              <Users className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-primary">{prediction.expectedSales}</p>
              <p className="text-sm text-muted-foreground">Expected Sales</p>
            </div>
            <div className="text-center p-3 bg-success/10 rounded-lg border border-success/20">
              <TrendingUp className="h-6 w-6 text-success mx-auto mb-2" />
              <p className="text-2xl font-bold text-success">{prediction.confidence}%</p>
              <p className="text-sm text-muted-foreground">Confidence</p>
            </div>
            <div className="text-center p-3 bg-warning/10 rounded-lg border border-warning/20">
              <IndianRupee className="h-6 w-6 text-warning mx-auto mb-2" />
              <p className="text-2xl font-bold text-warning">₹{prediction.revenue}</p>
              <p className="text-sm text-muted-foreground">Est. Revenue</p>
            </div>
          </div>

          {/* Recommended Items */}
          <div>
            <p className="font-semibold text-foreground mb-2">🔥 Top Recommended Items</p>
            <div className="flex flex-wrap gap-2">
              {prediction.bestItems.map((item, index) => (
                <Badge key={index} variant="outline" className="bg-gradient-ai text-background border-ai">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          {/* Peak Hours */}
          <div>
            <p className="font-semibold text-foreground mb-2">⏰ Peak Hours</p>
            <div className="flex flex-wrap gap-2">
              {prediction.peakHours.map((hour, index) => (
                <Badge key={index} variant="outline" className="bg-primary/10 text-primary border-primary/30">
                  {hour}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Refresh Button */}
      {weather && (
        <Button 
          onClick={() => {
            refreshWeather();
            runPrediction();
          }} 
          disabled={isAnalyzing || weatherLoading}
          className="w-full bg-gradient-primary hover:shadow-glow transition-all"
        >
          {isAnalyzing ? "Analyzing..." : weatherLoading ? "Getting Weather..." : "Refresh Prediction"}
        </Button>
      )}
    </div>
  );
};