import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import ChatBot from "./components/ChatBot";
import Home from "./pages/Home";
import DrivewayCleaning from "./pages/DrivewayCleaning";
import DeckCleaning from "./pages/DeckCleaning";
import SidingWashing from "./pages/SidingWashing";
import VehicleWashing from "./pages/VehicleWashing";
import ServiceAreas from "./pages/ServiceAreas";
import Booking from "./pages/Booking";
import WalkwayCleaning from "./pages/WalkwayCleaning";

// When a page loads (or the route changes) with a section hash in the URL,
// scroll to that section once it has rendered. Section links elsewhere on
// the site point at `/#section`, so this is what lands visitors on the
// right part of the homepage instead of the top.
function HashScroll() {
  const [location] = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    let timer: number | undefined;
    const attempt = () => {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (tries++ < 10) {
        timer = window.setTimeout(attempt, 100);
      }
    };
    timer = window.setTimeout(attempt, 50);
    return () => window.clearTimeout(timer);
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <HashScroll />
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/driveway-cleaning" component={DrivewayCleaning} />
      <Route path="/deck-cleaning" component={DeckCleaning} />
      <Route path="/walkway-cleaning" component={WalkwayCleaning} />
      <Route path="/siding-washing" component={SidingWashing} />
      <Route path="/vehicle-washing" component={VehicleWashing} />
      <Route path="/service-areas" component={ServiceAreas} />
      <Route path="/booking" component={Booking} />
      <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
            <ChatBot />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
