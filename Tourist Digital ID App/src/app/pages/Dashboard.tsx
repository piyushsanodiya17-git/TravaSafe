import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { AlertTriangle, MapPin, Phone, Shield, Bell } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";

export function Dashboard() {
  const [updates] = useState([
    { id: 1, type: "safety", message: "Stay hydrated - High temperature alert", time: "10 min ago" },
    { id: 2, type: "reminder", message: "Check-in closes in 2 hours", time: "1 hour ago" },
    { id: 3, type: "info", message: "Local festival today at 6 PM", time: "3 hours ago" },
  ]);

  const handleQuickSOS = () => {
    toast.error("SOS Alert Triggered! Contacting emergency services...", {
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Digital ID Card */}
      <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 shadow-xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm opacity-90">Tourist Digital ID</p>
            <h2 className="text-2xl font-bold mt-1">John Traveler</h2>
          </div>
          <Badge className="bg-white text-indigo-600">Verified</Badge>
        </div>
        
        <div className="space-y-2 mt-6">
          <div className="flex justify-between">
            <span className="text-sm opacity-90">ID Number</span>
            <span className="font-mono">TID-2026-4821</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm opacity-90">Country</span>
            <span>United States</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm opacity-90">Valid Until</span>
            <span>Dec 31, 2026</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm opacity-90">Current Location</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              Paris, France
            </span>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={handleQuickSOS}
          className="h-24 bg-red-600 hover:bg-red-700 text-white flex flex-col items-center justify-center gap-2"
        >
          <AlertTriangle className="w-8 h-8" />
          <span>Emergency SOS</span>
        </Button>
        
        <Link to="/geofencing">
          <Button className="h-24 w-full bg-blue-600 hover:bg-blue-700 text-white flex flex-col items-center justify-center gap-2">
            <Shield className="w-8 h-8" />
            <span>Safe Zone</span>
          </Button>
        </Link>

        <a href="tel:112">
          <Button className="h-24 w-full bg-orange-600 hover:bg-orange-700 text-white flex flex-col items-center justify-center gap-2">
            <Phone className="w-8 h-8" />
            <span>Emergency Call</span>
          </Button>
        </a>

        <Link to="/ai-monitor">
          <Button className="h-24 w-full bg-purple-600 hover:bg-purple-700 text-white flex flex-col items-center justify-center gap-2">
            <Bell className="w-8 h-8" />
            <span>AI Safety</span>
          </Button>
        </Link>
      </div>

      {/* Updates & Reminders */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-600" />
          Updates & Reminders
        </h3>
        <div className="space-y-3">
          {updates.map((update) => (
            <div key={update.id} className="border-l-4 border-indigo-600 pl-3 py-2">
              <p className="text-sm">{update.message}</p>
              <p className="text-xs text-gray-500 mt-1">{update.time}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Local Volunteers */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Local Volunteers Nearby</h3>
        <div className="space-y-3">
          {[
            { name: "Marie Dubois", language: "English, French", distance: "0.5 km", rating: 4.9 },
            { name: "Pierre Laurent", language: "English, Spanish", distance: "1.2 km", rating: 4.8 },
            { name: "Sophie Chen", language: "English, Mandarin", distance: "2.1 km", rating: 5.0 },
          ].map((volunteer, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{volunteer.name}</p>
                <p className="text-sm text-gray-600">{volunteer.language}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-indigo-600">{volunteer.distance}</p>
                <p className="text-xs text-gray-500">⭐ {volunteer.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
