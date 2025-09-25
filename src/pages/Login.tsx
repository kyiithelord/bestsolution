import { useMemo, useState } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";

export default function Login() {
  const { login, getInvite, acceptInvite } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = useMemo(() => new URLSearchParams(location.search).get("redirect") || "/admin", [location.search]);
  const inviteToken = useMemo(() => new URLSearchParams(location.search).get("token") || "", [location.search]);
  const invite = inviteToken ? getInvite(inviteToken) : null;

  const canAccessLogin = (() => {
    if (invite) return true;
    try { return sessionStorage.getItem('login_access_granted') === '1'; } catch { return false; }
  })();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (invite) {
      if (!password) {
        setError("Please set a password to accept your invite");
        return;
      }
      const ok = acceptInvite(inviteToken, password);
      if (!ok) {
        setError("Invalid or expired invite");
        return;
      }
      navigate(redirect);
      return;
    }

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
    const ok = login(email, password);
    if (!ok) {
      setError("Invalid credentials");
      return;
    }
    navigate(redirect);
  };

  if (!canAccessLogin) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-lg p-6">
        <h1 className="text-xl font-semibold mb-4">{invite ? "Accept Invite" : "Login"}</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          {!invite && (
            <>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </>
          )}

          {invite && (
            <>
              <div className="space-y-2">
                <Label>You're joining as</Label>
                <div className="text-sm text-muted-foreground">{invite.name} ({invite.email})</div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Set Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </>
          )}

          {error && <div className="text-sm text-red-500">{error}</div>}
          <Button type="submit" className="w-full">{invite ? "Create Account" : "Login"}</Button>
      </form>
      </div>
    </div>
  );
}