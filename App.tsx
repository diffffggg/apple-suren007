import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import { Toaster } from "sonner";
import ErrorBoundary from "./components/ErrorBoundary";
import { AuthProvider } from "./contexts/AuthContext";
import { StoreProvider } from "./contexts/StoreContext";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const Admin = lazy(() => import("./pages/Admin"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/admin" component={Admin} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <AuthProvider>
          <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
            <Router />
          </Suspense>
          <Toaster
            position="top-center"
            offset={88}
            toastOptions={{
              style: {
                background: "rgba(251, 249, 246, 0.96)",
                border: "1px solid rgba(184, 146, 90, 0.25)",
                color: "#1D1D1F",
                borderRadius: "16px",
                boxShadow: "0 24px 60px -34px rgba(29, 29, 31, 0.45)",
                backdropFilter: "blur(16px)",
                fontSize: "12.5px",
              },
              className: "font-sans",
            }}
          />
        </AuthProvider>
      </StoreProvider>
    </ErrorBoundary>
  );
}
