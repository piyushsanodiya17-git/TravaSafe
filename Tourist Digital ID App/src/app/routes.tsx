import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Geofencing } from "./pages/Geofencing";
import { HotelsRestaurants } from "./pages/HotelsRestaurants";
import { Emergency } from "./pages/Emergency";
import { FlightMonitor } from "./pages/FlightMonitor";
import { AISafetyMonitor } from "./pages/AISafetyMonitor";
import { Profile } from "./pages/Profile";
import { Root } from "./pages/Root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "geofencing", Component: Geofencing },
      { path: "hotels", Component: HotelsRestaurants },
      { path: "emergency", Component: Emergency },
      { path: "flight", Component: FlightMonitor },
      { path: "ai-monitor", Component: AISafetyMonitor },
      { path: "profile", Component: Profile },
    ],
  },
]);
