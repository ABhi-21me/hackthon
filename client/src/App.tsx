import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import LandingPage from "@/components/landing/landing-page";
import RegistrationForm from "@/components/auth/registration-form";
import AiClone from "@/pages/ai-clone";
import Opportunities from "@/pages/opportunities";
import CareerPaths from "@/pages/career-paths";
import Learning from "@/pages/learning";
import AppLayout from "@/components/layout/app-layout";
import { ThemeProvider } from "@/lib/theme-provider";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/register" component={RegistrationForm} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/ai-clone" component={AiClone} />
      <Route path="/opportunities" component={Opportunities} />
      <Route path="/career-paths" component={CareerPaths} />
      <Route path="/learning" component={Learning} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <AppLayout>
        <Router />
      </AppLayout>
    </ThemeProvider>
  );
}

export default App;
