import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { AlertTriangle, Phone, MapPin, Ambulance, Shield, Heart, Users } from "lucide-react";
import { toast } from "sonner";

export function Emergency() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const handleSOSPress = () => {
    setSosActive(true);
    let count = 3;
    setCountdown(count);

    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      if (count === 0) {
        clearInterval(timer);
        toast.error("🚨 SOS ACTIVATED!", {
          description: "Emergency services notified. Help is on the way.",
          duration: 10000,
        });
        setTimeout(() => setSosActive(false), 2000);
      }
    }, 1000);
  };

  const emergencyContacts = [
    { name: "Police", number: "112", icon: Shield, color: "bg-blue-600" },
    { name: "Ambulance", number: "112", icon: Ambulance, color: "bg-red-600" },
    { name: "Tourist Helpline", number: "+33 1 234 567", icon: Phone, color: "bg-green-600" },
  ];

  const nearbyHospitals = [
    {
      name: "Hôpital Hôtel-Dieu",
      distance: "1.2 km",
      specialty: "Emergency Care",
      waitTime: "15 min",
    },
    {
      name: "American Hospital of Paris",
      distance: "3.8 km",
      specialty: "International Patients",
      waitTime: "25 min",
    },
    {
      name: "Clinique Saint-Louis",
      distance: "2.4 km",
      specialty: "General Medicine",
      waitTime: "20 min",
    },
  ];

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900">Emergency & SOS</h1>
        <p className="text-gray-600 mt-1">Quick access to emergency services</p>
      </div>

      {/* SOS Button */}
      <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
        <div className="text-center space-y-4">
          <AlertTriangle className="w-12 h-12 text-red-600 mx-auto" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Emergency SOS</h2>
            <p className="text-sm text-gray-600 mt-1">
              Press and hold for 3 seconds to activate
            </p>
          </div>

          <Button
            onMouseDown={handleSOSPress}
            onMouseUp={() => {
              setSosActive(false);
              setCountdown(3);
            }}
            onTouchStart={handleSOSPress}
            onTouchEnd={() => {
              setSosActive(false);
              setCountdown(3);
            }}
            className={`w-32 h-32 rounded-full text-white font-bold text-lg transition-all ${
              sosActive
                ? "bg-red-700 scale-110 shadow-2xl"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {sosActive ? countdown : "SOS"}
          </Button>

          <p className="text-xs text-gray-500">
            This will alert emergency services and share your live location
          </p>
        </div>
      </Card>

      {/* Emergency Contacts */}
      <div>
        <h3 className="font-semibold mb-3">Emergency Contacts</h3>
        <div className="space-y-3">
          {emergencyContacts.map((contact, idx) => {
            const Icon = contact.icon;
            return (
              <Card key={idx} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`${contact.color} p-3 rounded-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{contact.name}</h4>
                      <p className="text-sm text-gray-600">{contact.number}</p>
                    </div>
                  </div>
                  <a href={`tel:${contact.number}`}>
                    <Button className={contact.color}>
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Nearby Hospitals */}
      <div>
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-600" />
          Nearby Hospitals & Doctors
        </h3>
        <div className="space-y-3">
          {nearbyHospitals.map((hospital, idx) => (
            <Card key={idx} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold">{hospital.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{hospital.specialty}</p>
                </div>
                <Badge variant="outline">{hospital.distance}</Badge>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-gray-500">
                  Est. wait time: {hospital.waitTime}
                </span>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <MapPin className="w-4 h-4 mr-1" />
                    Directions
                  </Button>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700">
                    <Phone className="w-4 h-4 mr-1" />
                    Call
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Emergency Volunteers */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-600" />
          Emergency Response Volunteers
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          Local volunteers trained in emergency response who can provide immediate assistance
        </p>
        <div className="space-y-2">
          {[
            { name: "Dr. Jean Martin", role: "Medical Professional", distance: "0.8 km" },
            { name: "Sarah Connor", role: "First Aid Certified", distance: "1.5 km" },
          ].map((volunteer, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-sm">{volunteer.name}</p>
                <p className="text-xs text-gray-600">{volunteer.role}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{volunteer.distance}</p>
                <Button size="sm" className="mt-1 h-7 text-xs bg-indigo-600 hover:bg-indigo-700">
                  Request Help
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Important Information */}
      <Card className="p-4 bg-yellow-50 border-yellow-200">
        <h3 className="font-semibold mb-2 text-yellow-900">Important Information</h3>
        <ul className="text-sm text-yellow-800 space-y-1">
          <li>• Your location is automatically shared during emergencies</li>
          <li>• Embassy contact: +33 1 43 12 22 22 (US Embassy)</li>
          <li>• Keep this app open during emergencies for tracking</li>
          <li>• All emergency services in France: Dial 112</li>
        </ul>
      </Card>
    </div>
  );
}
