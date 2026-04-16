import { Outlet, Link, useLocation } from "react-router";
import { Home, Map, Hotel, AlertCircle, Plane, Mic, User } from "lucide-react";

export function Root() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/geofencing", icon: Map, label: "Area" },
    { path: "/hotels", icon: Hotel, label: "Places" },
    { path: "/emergency", icon: AlertCircle, label: "SOS" },
    { path: "/flight", icon: Plane, label: "Flight" },
    { path: "/ai-monitor", icon: Mic, label: "AI Safety" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pb-20">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center max-w-screen-xl mx-auto">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center py-2 px-3 transition-colors ${
                  isActive
                    ? "text-indigo-600"
                    : "text-gray-500 hover:text-indigo-500"
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? "fill-indigo-100" : ""}`} />
                <span className="text-xs mt-1">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
