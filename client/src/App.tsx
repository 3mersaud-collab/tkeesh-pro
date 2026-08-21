import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { lazy, Suspense } from "react";

// Lazy-load non-critical routes for code-splitting
const CalculatorPage = lazy(() => import("./pages/CalculatorPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const MadfuPage = lazy(() => import("./pages/MadfuPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const TabbyPage = lazy(() => import("./pages/TabbyPage"));
const TamaraPage = lazy(() => import("./pages/TamaraPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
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
    </Suspense>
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
