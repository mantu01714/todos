import { NhostProvider } from "@nhost/react";
import { NhostApolloProvider } from "@nhost/react-apollo";
import { useAuthenticationStatus } from "@nhost/react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import nhost from "@/lib/nhost";
import AuthForm from "@/components/AuthForm";
import TodoApp from "@/components/TodoApp";

const AuthGate = () => {
  const { isAuthenticated, isLoading } = useAuthenticationStatus();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-4 w-4 rounded-full bg-muted animate-pulse" />
      </div>
    );
  }

  return isAuthenticated ? <TodoApp /> : <AuthForm />;
};

const App = () => (
  <NhostProvider nhost={nhost}>
    <NhostApolloProvider nhost={nhost}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthGate />
      </TooltipProvider>
    </NhostApolloProvider>
  </NhostProvider>
);

export default App;
