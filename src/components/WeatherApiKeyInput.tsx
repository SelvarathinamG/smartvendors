import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Key, ExternalLink } from 'lucide-react';

interface WeatherApiKeyInputProps {
  onApiKeySubmit: (key: string) => void;
  loading?: boolean;
}

export const WeatherApiKeyInput = ({ onApiKeySubmit, loading }: WeatherApiKeyInputProps) => {
  const [apiKey, setApiKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      onApiKeySubmit(apiKey.trim());
    }
  };

  return (
    <Card className="bg-muted/20 border-warning/30 p-6">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Key className="h-5 w-5 text-warning" />
          <h3 className="font-semibold text-foreground">Weather API Setup Required</h3>
        </div>
        
        <p className="text-sm text-muted-foreground">
          To get real-time weather data for smart predictions, please provide your OpenWeatherMap API key.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <Label htmlFor="api-key" className="text-sm font-medium text-foreground">
              OpenWeatherMap API Key
            </Label>
            <Input
              id="api-key"
              type="password"
              placeholder="Enter your API key here..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="mt-1"
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={!apiKey.trim() || loading}
            className="w-full bg-gradient-primary hover:shadow-glow transition-all"
          >
            {loading ? 'Connecting...' : 'Connect Weather Service'}
          </Button>
        </form>
        
        <div className="pt-3 border-t border-muted/30">
          <p className="text-xs text-muted-foreground mb-2">
            Don't have an API key?
          </p>
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => window.open('https://openweathermap.org/api', '_blank')}
          >
            <ExternalLink className="h-3 w-3 mr-1" />
            Get Free API Key
          </Button>
        </div>
      </div>
    </Card>
  );
};