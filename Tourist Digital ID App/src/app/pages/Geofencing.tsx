import { useState, useEffect } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import { MapPin, AlertTriangle, CheckCircle, Shield } from "lucide-react";
import { toast } from "sonner";

export function Geofencing() {
  const [isGeofenceActive, setIsGeofenceActive] = useState(false);
  const [areaName, setAreaName] = useState("Central Paris Tourist Zone");
  const [radius, setRadius] = useState("5");
  const [isOutsideZone, setIsOutsideZone] = useState(false);
  const [warningCountdown, setWarningCountdown] = useState<number | null>(null);

  // Simulate boundary crossing
  const simulateBoundaryCross = () => {
    setIsOutsideZone(true);
    setWarningCountdown(30);
    toast.warning("⚠️ Area Boundary Alert!", {
      description: "You've crossed your defined safe area. Respond within 30 seconds.",
      duration: 5000,
    });
  };

  // Countdown timer
  useEffect(() => {
    if (warningCountdown === null || warningCountdown <= 0) return;

    const timer = setInterval(() => {
      setWarningCountdown((prev) => {
        if (prev === null || prev <= 1) {
          // Time's up - share location with police
          toast.error("🚨 Alert Escalated!", {
            description: "Your live location has been shared with nearby police station.",
            duration: 5000,
          });
          return null;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [warningCountdown]);

  const handleRespondToAlert = () => {
    setWarningCountdown(null);
    setIsOutsideZone(false);
    toast.success("Alert dismissed. Stay safe!");
  };

  const toggleGeofence = (checked: boolean) => {
    setIsGeofenceActive(checked);
    if (checked) {
      toast.success("Geofence activated! You'll be alerted if you leave the defined area.");
    } else {
      toast.info("Geofence deactivated.");
      setWarningCountdown(null);
      setIsOutsideZone(false);
    }
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900">Area Definition & Geofencing</h1>
        <p className="text-gray-600 mt-1">Define your safe travel zone and get alerts</p>
      </div>

      {/* Warning Banner */}
      {isOutsideZone && warningCountdown !== null && (
        <Card className="bg-red-50 border-red-200 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-red-900">Boundary Alert!</h3>
              <p className="text-sm text-red-700 mt-1">
                You've left your safe zone. Respond within {warningCountdown} seconds or your location will be shared with authorities.
              </p>
              <Button
                onClick={handleRespondToAlert}
                className="mt-3 bg-red-600 hover:bg-red-700"
                size="sm"
              >
                I'm Safe - Dismiss Alert
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Geofence Status */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className={`w-8 h-8 ${isGeofenceActive ? "text-green-600" : "text-gray-400"}`} />
            <div>
              <h3 className="font-semibold">Geofence Status</h3>
              <p className="text-sm text-gray-600">
                {isGeofenceActive ? "Active & Monitoring" : "Inactive"}
              </p>
            </div>
          </div>
          <Switch checked={isGeofenceActive} onCheckedChange={toggleGeofence} />
        </div>
      </Card>

      {/* Map Simulation */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-indigo-600" />
          Your Safe Zone
        </h3>
        <div className="relative w-full h-64 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden">
          {/* Simulated map */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-48 h-48 rounded-full border-4 ${isGeofenceActive ? 'border-green-500' : 'border-gray-400'} opacity-30`} />
            <div className={`absolute w-32 h-32 rounded-full border-4 ${isGeofenceActive ? 'border-green-600' : 'border-gray-500'} opacity-50`} />
            <div className="absolute w-4 h-4 bg-indigo-600 rounded-full animate-pulse">
              <div className="absolute inset-0 bg-indigo-600 rounded-full animate-ping" />
            </div>
          </div>
          {isGeofenceActive && (
            <Badge className="absolute top-3 right-3 bg-green-600">
              <CheckCircle className="w-3 h-3 mr-1" />
              Protected
            </Badge>
          )}
        </div>
      </Card>

      {/* Area Configuration */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Configure Safe Area</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="area-name">Area Name</Label>
            <Input
              id="area-name"
              value={areaName}
              onChange={(e) => setAreaName(e.target.value)}
              placeholder="e.g., Central Paris Tourist Zone"
            />
          </div>

          <div>
            <Label htmlFor="radius">Radius (km)</Label>
            <Input
              id="radius"
              type="number"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              placeholder="5"
            />
          </div>

          <div className="pt-2">
            <Label>Alert Settings</Label>
            <div className="mt-2 space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Push notification when boundary crossed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>30-second response window</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Auto-share location to police if no response</span>
              </div>
            </div>
          </div>

          <Button className="w-full" disabled={!isGeofenceActive}>
            Save Area Settings
          </Button>
        </div>
      </Card>

      {/* Test Feature */}
      <Card className="p-4 bg-gray-50">
        <h3 className="font-semibold mb-2">Test Geofence</h3>
        <p className="text-sm text-gray-600 mb-3">
          Simulate crossing the boundary to test the alert system
        </p>
        <Button
          onClick={simulateBoundaryCross}
          variant="outline"
          className="w-full"
          disabled={!isGeofenceActive}
        >
          Simulate Boundary Crossing
        </Button>
      </Card>
    </div>
  );
}
