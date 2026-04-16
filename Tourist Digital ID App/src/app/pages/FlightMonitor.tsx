import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Plane, Clock, MapPin, AlertCircle, CheckCircle, Bell } from "lucide-react";
import { toast } from "sonner";

export function FlightMonitor() {
  const [flightNumber, setFlightNumber] = useState("");
  const [isTracking, setIsTracking] = useState(true);

  const currentFlight = {
    flightNumber: "AF 1234",
    airline: "Air France",
    from: "Paris CDG",
    to: "New York JFK",
    departure: "Apr 16, 2026 14:30",
    arrival: "Apr 16, 2026 17:45",
    status: "On Time",
    gate: "2F - Gate 42",
    terminal: "Terminal 2F",
    checkInCloses: "Apr 16, 2026 12:30",
    boardingTime: "Apr 16, 2026 14:00",
  };

  const upcomingFlights = [
    {
      flightNumber: "BA 890",
      airline: "British Airways",
      date: "Apr 23, 2026",
      route: "London → Paris",
      status: "Scheduled",
    },
    {
      flightNumber: "LH 456",
      airline: "Lufthansa",
      date: "Apr 30, 2026",
      route: "Paris → Berlin",
      status: "Scheduled",
    },
  ];

  const handleTrackFlight = () => {
    if (flightNumber) {
      toast.success("Flight tracking activated!", {
        description: `Monitoring ${flightNumber}. You'll receive updates.`,
      });
    }
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900">Flight Monitoring</h1>
        <p className="text-gray-600 mt-1">Track your flights and get real-time updates</p>
      </div>

      {/* Current Flight */}
      <Card className="p-4 bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
        <div className="flex items-start justify-between mb-4">
          <div>
            <Badge className="bg-green-600 mb-2">
              <CheckCircle className="w-3 h-3 mr-1" />
              {currentFlight.status}
            </Badge>
            <h2 className="text-xl font-bold">{currentFlight.flightNumber}</h2>
            <p className="text-sm text-gray-600">{currentFlight.airline}</p>
          </div>
          <Plane className="w-8 h-8 text-indigo-600" />
        </div>

        <div className="space-y-3 mt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">From</p>
              <p className="font-semibold">{currentFlight.from}</p>
              <p className="text-xs text-gray-500">{currentFlight.departure}</p>
            </div>
            <div className="flex-1 mx-4 border-t-2 border-dashed border-gray-300 relative">
              <Plane className="w-4 h-4 text-indigo-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-90" />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">To</p>
              <p className="font-semibold">{currentFlight.to}</p>
              <p className="text-xs text-gray-500">{currentFlight.arrival}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t">
            <div>
              <p className="text-xs text-gray-600">Terminal & Gate</p>
              <p className="font-medium text-sm">{currentFlight.gate}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Boarding Time</p>
              <p className="font-medium text-sm">
                {new Date(currentFlight.boardingTime).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Flight Timeline */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-600" />
          Flight Timeline
        </h3>
        <div className="space-y-4">
          {[
            {
              time: "12:30",
              event: "Check-in closes",
              status: "upcoming",
              icon: AlertCircle,
            },
            {
              time: "14:00",
              event: "Boarding begins",
              status: "upcoming",
              icon: Clock,
            },
            {
              time: "14:30",
              event: "Scheduled departure",
              status: "upcoming",
              icon: Plane,
            },
            {
              time: "17:45",
              event: "Expected arrival",
              status: "upcoming",
              icon: MapPin,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 text-sm font-medium text-gray-600">
                  {item.time}
                </div>
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-indigo-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.event}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Track New Flight */}
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Track Another Flight</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="flight-number">Flight Number</Label>
            <Input
              id="flight-number"
              placeholder="e.g., AF 1234"
              value={flightNumber}
              onChange={(e) => setFlightNumber(e.target.value)}
            />
          </div>
          <Button onClick={handleTrackFlight} className="w-full bg-indigo-600 hover:bg-indigo-700">
            <Bell className="w-4 h-4 mr-2" />
            Track Flight
          </Button>
        </div>
      </Card>

      {/* Upcoming Flights */}
      <div>
        <h3 className="font-semibold mb-3">Upcoming Flights</h3>
        <div className="space-y-3">
          {upcomingFlights.map((flight, idx) => (
            <Card key={idx} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{flight.flightNumber}</h4>
                    <Badge variant="outline" className="text-xs">
                      {flight.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{flight.airline}</p>
                  <p className="text-sm text-gray-600 mt-1">{flight.route}</p>
                  <p className="text-xs text-gray-500 mt-1">{flight.date}</p>
                </div>
                <Plane className="w-6 h-6 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-2 text-blue-900 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Active Notifications
        </h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Gate changes and delays</li>
          <li>• Check-in and boarding reminders</li>
          <li>• Baggage claim updates</li>
          <li>• Flight status changes</li>
        </ul>
      </Card>
    </div>
  );
}
