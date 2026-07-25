import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CalculatorPage from "./pages/CalculatorPage";
import FaqPage from "./pages/FaqPage";
import Home from "./pages/Home";
import LandingPage from "./pages/LandingPage";
import MadfuPage from "./pages/MadfuPage";
import PrivacyPage from "./pages/PrivacyPage";
import TabbyPage from "./pages/TabbyPage";
import TamaraPage from "./pages/TamaraPage";
import TermsPage from "./pages/TermsPage";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/calculator"} component={CalculatorPage} />
      <Route path={"/takyeesh-tabby"} component={TabbyPage} />
      <Route path={"/cash-tamara"} component={TamaraPage} />
      <Route path={"/takyeesh-madfu"} component={MadfuPage} />
      <Route path={"/faq"} component={FaqPage} />
      <Route path={"/landing"} component={LandingPage} />
      <Route path={"/privacy"} component={PrivacyPage} />
      <Route path={"/privacy-policy"} component={PrivacyPage} />
      <Route path={"/terms"} component={TermsPage} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
