import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { User, Phone, Mail, MapPin, Users, Shield, Bell, Settings } from "lucide-react";
import { toast } from "sonner";

export function Profile() {
  const [emergencyContacts, setEmergencyContacts] = useState([
    { name: "Sarah Johnson", relationship: "Spouse", phone: "+1 555 0123" },
    { name: "Mike Thompson", relationship: "Friend", phone: "+1 555 0456" },
  ]);

  const handleSaveProfile = () => {
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900">Profile & Settings</h1>
        <p className="text-gray-600 mt-1">Manage your tourist profile and preferences</p>
      </div>

      {/* Profile Card */}
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">John Traveler</h2>
            <p className="text-gray-600">Tourist ID: TID-2026-4821</p>
            <Badge className="mt-2 bg-green-600">Verified Account</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="full-name">Full Name</Label>
            <Input id="full-name" defaultValue="John Traveler" />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="email" type="email" defaultValue="john@example.com" className="pl-10" />
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="phone" type="tel" defaultValue="+1 555 1234" className="pl-10" />
            </div>
          </div>

          <div>
            <Label htmlFor="country">Home Country</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input id="country" defaultValue="United States" className="pl-10" />
            </div>
          </div>

          <Button onClick={handleSaveProfile} className="w-full bg-indigo-600 hover:bg-indigo-700">
            Save Profile
          </Button>
        </div>
      </Card>

      {/* Emergency Contacts */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-red-600" />
          Emergency Contacts
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          These contacts will be notified during emergencies
        </p>
        <div className="space-y-3">
          {emergencyContacts.map((contact, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{contact.name}</p>
                  <p className="text-sm text-gray-600">{contact.relationship}</p>
                  <p className="text-sm text-gray-600 mt-1">{contact.phone}</p>
                </div>
                <Button size="sm" variant="outline">
                  Edit
                </Button>
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full">
            + Add Emergency Contact
          </Button>
        </div>
      </Card>

      {/* Travel Information */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Current Travel Information</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Current Location</span>
            <span className="font-medium">Paris, France</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Accommodation</span>
            <span className="font-medium">Hotel Le Marais</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Trip Duration</span>
            <span className="font-medium">Apr 10 - Apr 25, 2026</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Embassy Contact</span>
            <span className="font-medium">+33 1 43 12 22 22</span>
          </div>
        </div>
      </Card>

      {/* Safety Settings */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-600" />
          Safety & Security
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-sm">Automatic Location Sharing</p>
              <p className="text-xs text-gray-600">Share location during emergencies</p>
            </div>
            <Badge className="bg-green-600">Enabled</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-sm">Geofence Alerts</p>
              <p className="text-xs text-gray-600">Get notified when leaving safe zone</p>
            </div>
            <Badge className="bg-green-600">Enabled</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-sm">AI Safety Monitor</p>
              <p className="text-xs text-gray-600">Real-time audio threat detection</p>
            </div>
            <Badge className="bg-green-600">Enabled</Badge>
          </div>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-600" />
          Notification Preferences
        </h3>
        <div className="space-y-3">
          {[
            { name: "Emergency Alerts", enabled: true },
            { name: "Flight Updates", enabled: true },
            { name: "Safety Reminders", enabled: true },
            { name: "Local Events", enabled: false },
          ].map((pref, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium">{pref.name}</span>
              <Badge className={pref.enabled ? "bg-green-600" : "bg-gray-400"}>
                {pref.enabled ? "On" : "Off"}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* App Settings */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Settings className="w-5 h-5 text-indigo-600" />
          App Settings
        </h3>
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start">
            Language & Region
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Privacy Policy
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Terms of Service
          </Button>
          <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
            Sign Out
          </Button>
        </div>
      </Card>
    </div>
  );
}
