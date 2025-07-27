import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, MapPin, Package, ShoppingCart, TrendingUp, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "AI Demand Predictor",
    description: "Weather-based sales forecasting with real-time analysis",
    icon: Brain,
    path: "/demand-predictor",
    color: "primary",
    gradient: "bg-gradient-primary"
  },
  {
    title: "CrowdSense Engine",
    description: "Optimal location intelligence for maximum profits",
    icon: MapPin,
    path: "/crowdsense",
    color: "secondary",
    gradient: "bg-gradient-secondary"
  },
  {
    title: "Smart Inventory",
    description: "AI-optimized stock levels and shortage predictions",
    icon: Package,
    path: "/inventory",
    color: "accent",
    gradient: "bg-gradient-accent"
  },
  {
    title: "Smart Shopping",
    description: "Auto-generated purchase lists based on demand",
    icon: ShoppingCart,
    path: "/shopping",
    color: "warning",
    gradient: "bg-gradient-warning"
  }
];

const Navigation = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="mb-12 text-center">
        <div className="flex items-center justify-center space-x-4 mb-6">
          <div className="relative">
            <Zap className="h-16 w-16 text-primary animate-pulse-glow" />
            <div className="absolute inset-0 bg-gradient-ai rounded-full opacity-20 animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              SmartVendor.AI
            </h1>
            <p className="text-muted-foreground text-xl mt-2">CrowdSense Engine • Street Food Intelligence</p>
          </div>
        </div>
        
        <div className="flex items-center justify-center space-x-4 mb-8">
          <Badge variant="outline" className="bg-gradient-ai text-background border-ai px-4 py-2">
            <Brain className="h-4 w-4 mr-2" />
            AI Powered
          </Badge>
          <Badge variant="outline" className="bg-gradient-success text-background border-success px-4 py-2">
            <TrendingUp className="h-4 w-4 mr-2" />
            Profit Optimized
          </Badge>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Transform your street food business with AI-powered insights. Choose a feature below to get started.
        </p>
      </header>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <Card 
              key={feature.path}
              className={`bg-gradient-card border-${feature.color}/20 shadow-card transition-all duration-300 hover:shadow-glow hover:scale-105 group`}
            >
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-4 bg-${feature.color}/20 rounded-xl group-hover:bg-${feature.color}/30 transition-colors`}>
                    <IconComponent className={`h-8 w-8 text-${feature.color}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
                
                <Link to={feature.path}>
                  <Button 
                    className={`w-full ${feature.gradient} hover:shadow-glow transition-all group-hover:scale-105`}
                    size="lg"
                  >
                    Launch {feature.title}
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Access Dashboard */}
      <div className="text-center mt-12">
        <Link to="/dashboard">
          <Button variant="outline" size="lg" className="bg-muted/10 hover:bg-muted/20">
            View All Features (Dashboard)
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </Link>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center">
        <p className="text-muted-foreground">
          Powered by AI • Built for Indian Street Food Vendors • 
          <span className="bg-gradient-ai bg-clip-text text-transparent font-semibold"> CrowdSense Technology</span>
        </p>
      </footer>
    </div>
  );
};

export default Navigation;