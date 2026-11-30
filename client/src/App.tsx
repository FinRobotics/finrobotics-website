import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Redirect, Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import UeberUns from "./pages/UeberUns";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import AGB from "./pages/AGB";
import Kontakt from "./pages/Kontakt";
import { LanguageRoute } from "./i18n/LanguageRoute";

/**
 * German pages live at "/…", English at "/en/…", Italian at "/it/…".
 * `nest` makes every <Link href="/kontakt"> inside a language resolve to that
 * language's URL automatically (e.g. "/en/kontakt").
 */
function Router() {
  return (
    <Switch>
      <Route path="/en" nest>
        <LanguageRoute lang="en">
          <Pages />
        </LanguageRoute>
      </Route>
      <Route path="/it" nest>
        <LanguageRoute lang="it">
          <Pages />
        </LanguageRoute>
      </Route>
      <Route>
        <LanguageRoute lang="de">
          <Pages />
        </LanguageRoute>
      </Route>
    </Switch>
  );
}

function Pages() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* The tax advisors page is now the home page; keep old links working. */}
      <Route path="/fuer-steuerberater">
        <Redirect to="/" replace />
      </Route>
      <Route path="/ueber-uns" component={UeberUns} />
      <Route path="/impressum" component={Impressum} />
      <Route path="/datenschutz" component={Datenschutz} />
      <Route path="/privacy" component={Datenschutz} />
      <Route path="/agb" component={AGB} />
      <Route path="/terms" component={AGB} />
      <Route path="/kontakt" component={Kontakt} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </ErrorBoundary>
  );
}

export default App;
