import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  MapPin, 
  AlertTriangle, 
  Filter,
  Layers,
  Navigation,
  Key
} from 'lucide-react';

// Crime hotspot data (mock)
const crimeHotspots = [
  { id: 1, lat: 40.7128, lng: -74.0060, risk: 85, type: 'Theft', incidents: 23, time: '2h ago' },
  { id: 2, lat: 40.7589, lng: -73.9851, risk: 72, type: 'Vandalism', incidents: 12, time: '4h ago' },
  { id: 3, lat: 40.7282, lng: -73.7949, risk: 91, type: 'Assault', incidents: 8, time: '1h ago' },
  { id: 4, lat: 40.6782, lng: -73.9442, risk: 67, type: 'Burglary', incidents: 15, time: '3h ago' },
  { id: 5, lat: 40.7831, lng: -73.9712, risk: 78, type: 'Drug Activity', incidents: 19, time: '30min ago' },
];

const getRiskColor = (risk: number) => {
  if (risk >= 85) return '#ef4444'; // Critical
  if (risk >= 70) return '#f97316'; // High
  if (risk >= 50) return '#eab308'; // Medium
  return '#22c55e'; // Low
};

const getRiskLabel = (risk: number) => {
  if (risk >= 85) return 'Critical';
  if (risk >= 70) return 'High';
  if (risk >= 50) return 'Medium';
  return 'Low';
};

// HotspotMarker will be defined inside the component after react-leaflet loads

export const CrimeMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const [apiKey, setApiKey] = useState<string>(() => 
    localStorage.getItem('google_maps_api_key') || ''
  );
  const [mapLoaded, setMapLoaded] = useState(false);
  const [apiKeyError, setApiKeyError] = useState('');

  const saveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('google_maps_api_key', apiKey.trim());
      setApiKeyError('');
      initializeMap();
    } else {
      setApiKeyError('Please enter a valid API key');
    }
  };

  const initializeMap = async () => {
    if (!mapRef.current || !apiKey.trim()) return;

    try {
      const loader = new Loader({
        apiKey: apiKey.trim(),
        version: 'weekly',
        libraries: ['places', 'geometry']
      });

      await loader.load();
      
      const map = new google.maps.Map(mapRef.current, {
        center: { lat: 40.7128, lng: -74.0060 },
        zoom: 11,
        mapTypeId: 'roadmap',
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ]
      });

      googleMapRef.current = map;

      // Add crime hotspots
      crimeHotspots.forEach((hotspot) => {
        const color = getRiskColor(hotspot.risk);

        // Add circle for hotspot area
        new google.maps.Circle({
          strokeColor: color,
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: color,
          fillOpacity: 0.2,
          map,
          center: { lat: hotspot.lat, lng: hotspot.lng },
          radius: hotspot.risk * 100, // Adjust radius for Google Maps
        });

        // Add marker
        const marker = new google.maps.Marker({
          position: { lat: hotspot.lat, lng: hotspot.lng },
          map,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            fillColor: color,
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2,
            scale: 8,
          },
          title: hotspot.type
        });

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div class="p-3 min-w-[200px]">
              <h3 class="font-semibold text-lg mb-2">${hotspot.type}</h3>
              <div class="space-y-1 text-sm">
                <p><strong>Risk Level:</strong> ${hotspot.risk}% (${getRiskLabel(hotspot.risk)})</p>
                <p><strong>Incidents:</strong> ${hotspot.incidents} in 24h</p>
                <p><strong>Last Update:</strong> ${hotspot.time}</p>
              </div>
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
        });
      });

      setMapLoaded(true);
      setApiKeyError('');
    } catch (error) {
      console.error('Failed to load Google Maps:', error);
      setApiKeyError('Failed to load Google Maps. Please check your API key.');
      setMapLoaded(false);
    }
  };

  useEffect(() => {
    if (apiKey.trim()) {
      initializeMap();
    }
  }, []);

  if (!apiKey.trim()) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-bold">Crime Hotspot Map</h1>
            <p className="text-muted-foreground">
              Enter your Google Maps API key to view the interactive map
            </p>
          </motion.div>
        </div>

        <Card className="stats-card max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Google Maps API Key Required
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="apiKey">API Key</Label>
              <Input
                id="apiKey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your Google Maps API key"
                onKeyPress={(e) => e.key === 'Enter' && saveApiKey()}
              />
              {apiKeyError && (
                <p className="text-sm text-destructive">{apiKeyError}</p>
              )}
            </div>
            <Button onClick={saveApiKey} className="w-full btn-police">
              Load Map
            </Button>
            <div className="text-xs text-muted-foreground">
              <p>Get your API key from the <a href="https://console.cloud.google.com/google/maps-apis" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Cloud Console</a></p>
              <p className="mt-1">Enable Maps JavaScript API for your project</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-bold">Crime Hotspot Map</h1>
          <p className="text-muted-foreground">
            Real-time crime prediction and hotspot visualization
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-2"
        >
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline" size="sm">
            <Layers className="mr-2 h-4 w-4" />
            Layers
          </Button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="stats-card h-[600px]">
              <CardContent className="p-0 h-full">
                <div className="h-full w-full rounded-lg overflow-hidden">
                  <div 
                    ref={mapRef} 
                    className="h-full w-full rounded-lg"
                    style={{ minHeight: '600px' }}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="stats-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Risk Legend
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-alert-critical rounded-full"></div>
                  <span className="text-sm">Critical (85%+)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-alert-high rounded-full"></div>
                  <span className="text-sm">High (70-84%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-alert-medium rounded-full"></div>
                  <span className="text-sm">Medium (50-69%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-alert-low rounded-full"></div>
                  <span className="text-sm">Low (0-49%)</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="stats-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Active Hotspots
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {crimeHotspots.slice(0, 3).map((hotspot) => (
                  <div key={hotspot.id} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium">{hotspot.type}</p>
                      <p className="text-xs text-muted-foreground">{hotspot.incidents} incidents</p>
                    </div>
                    <Badge 
                      className={
                        hotspot.risk >= 85 ? 'alert-critical' :
                        hotspot.risk >= 70 ? 'alert-high' :
                        hotspot.risk >= 50 ? 'alert-medium' : 'alert-low'
                      }
                    >
                      {hotspot.risk}%
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="stats-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Map Controls
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <MapPin className="mr-2 h-4 w-4" />
                  Center on Location
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Layers className="mr-2 h-4 w-4" />
                  Toggle Heatmap
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter by Time
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};