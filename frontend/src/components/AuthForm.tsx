import { useState } from "react";
import { useSignInEmailPassword, useSignUpEmailPassword } from "@nhost/react";

const AuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    signInEmailPassword,
    isLoading: isSignInLoading,
    error: signInError,
  } = useSignInEmailPassword();

  const {
    signUpEmailPassword,
    isLoading: isSignUpLoading,
    error: signUpError,
  } = useSignUpEmailPassword();

  const isLoading = isSignInLoading || isSignUpLoading;
  const error = signInError || signUpError;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      await signUpEmailPassword(email, password);
    } else {
      await signInEmailPassword(email, password);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-[360px]">
        <div className="task-card p-8">
          <h1 className="text-sm font-semibold text-foreground mb-1">
            {isSignUp ? "Create account" : "Sign in"}
          </h1>
          <p className="task-metadata mb-6">
            {isSignUp
              ? "Enter your email to get started."
              : "Enter your credentials to continue."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              placeholder="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="task-input border-b border-border px-3 py-3"
              required
              autoFocus
            />
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="task-input border-b border-border px-3 py-3"
              required
              minLength={6}
            />

            {error && (
              <p className="text-xs text-destructive font-medium">
                {error.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-10 rounded-md bg-primary text-primary-foreground text-sm font-medium transition-colors hover:opacity-90 disabled:opacity-50"
            >
              {isLoading
                ? "..."
                : isSignUp
                ? "Create account"
                : "Sign in"}
            </button>
          </form>

          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="mt-4 w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {isSignUp
              ? "Already have an account? Sign in"
              : "Need an account? Sign up"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
