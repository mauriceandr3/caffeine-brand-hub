import { Button } from "@/components/ui/button";
import { Lock, LogIn } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface AuthGateProps {
  children: React.ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const { identity, login, isLoggingIn } = useInternetIdentity();

  if (identity) return <>{children}</>;

  return (
    <div
      className="flex items-center justify-center h-full min-h-[60vh]"
      data-ocid="auth.gate.panel"
    >
      <div className="text-center max-w-sm">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Lock className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-xl font-display font-bold text-foreground mb-2">
          Sign in required
        </h2>
        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          This section is available to authenticated team members. Sign in with
          Internet Identity to continue.
        </p>
        <Button
          data-ocid="auth.login.button"
          onClick={login}
          disabled={isLoggingIn}
          className="bg-primary hover:bg-primary/90 text-white gap-2"
        >
          <LogIn className="w-4 h-4" />
          {isLoggingIn ? "Signing in..." : "Sign In"}
        </Button>
      </div>
    </div>
  );
}
