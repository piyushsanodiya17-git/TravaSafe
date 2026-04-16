import { useState } from "react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search, MapPin, Star, Phone, ExternalLink } from "lucide-react";
import { Button } from "../components/ui/button";

export function HotelsRestaurants() {
  const [searchQuery, setSearchQuery] = useState("");

  const hotels = [
    {
      id: 1,
      name: "Hotel Le Marais",
      rating: 4.8,
      price: "€€€",
      distance: "0.8 km",
      address: "12 Rue des Francs Bourgeois",
      phone: "+33 1 42 77 12 34",
      verified: true,
    },
    {
      id: 2,
      name: "Paris Central Inn",
      rating: 4.5,
      price: "€€",
      distance: "1.2 km",
      address: "45 Boulevard Saint-Michel",
      phone: "+33 1 43 54 23 45",
      verified: true,
    },
    {
      id: 3,
      name: "Boutique Hotel Seine",
      rating: 4.9,
      price: "€€€€",
      distance: "2.1 km",
      address: "78 Quai de la Tournelle",
      phone: "+33 1 44 07 98 76",
      verified: true,
    },
  ];

  const restaurants = [
    {
      id: 1,
      name: "Le Petit Bistro",
      cuisine: "French",
      rating: 4.7,
      price: "€€",
      distance: "0.3 km",
      address: "23 Rue de Rivoli",
      phone: "+33 1 42 33 44 55",
      touristFriendly: true,
    },
    {
      id: 2,
      name: "Sakura Sushi",
      cuisine: "Japanese",
      rating: 4.6,
      price: "€€€",
      distance: "0.9 km",
      address: "56 Avenue des Champs-Élysées",
      phone: "+33 1 45 62 77 88",
      touristFriendly: true,
    },
    {
      id: 3,
      name: "Mama Mia Trattoria",
      cuisine: "Italian",
      rating: 4.8,
      price: "€€",
      distance: "1.5 km",
      address: "34 Rue du Faubourg Saint-Honoré",
      phone: "+33 1 47 42 11 22",
      touristFriendly: true,
    },
  ];

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-gray-900">Hotels & Restaurants</h1>
        <p className="text-gray-600 mt-1">Find verified places nearby</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Search hotels, restaurants..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="hotels" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="hotels">Hotels</TabsTrigger>
          <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
        </TabsList>

        <TabsContent value="hotels" className="space-y-4 mt-4">
          {hotels.map((hotel) => (
            <Card key={hotel.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{hotel.name}</h3>
                    {hotel.verified && (
                      <Badge className="bg-green-600 text-xs">Verified</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      {hotel.rating}
                    </span>
                    <span>{hotel.price}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {hotel.distance}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3">{hotel.address}</p>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
                <Button size="sm" className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Details
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="restaurants" className="space-y-4 mt-4">
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{restaurant.name}</h3>
                    {restaurant.touristFriendly && (
                      <Badge className="bg-blue-600 text-xs">Tourist Friendly</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {restaurant.cuisine}
                    </Badge>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      {restaurant.rating}
                    </span>
                    <span>{restaurant.price}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {restaurant.distance}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3">{restaurant.address}</p>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
                <Button size="sm" className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Menu
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Quick Tips */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-2 text-blue-900">Tourist Tips</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• All listed venues are tourist-verified and safe</li>
          <li>• English-speaking staff available at verified locations</li>
          <li>• Report any issues through the app for immediate assistance</li>
        </ul>
      </Card>
    </div>
  );
}
