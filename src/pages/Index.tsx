import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";

export default function Index() {
  const { isSetupNeeded } = useAuth();
  // Default admin is seeded on first load; no setup redirect
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-2">Welcome</h1>
      <p className="text-muted-foreground">Use the admin to configure the site.</p>
      <Link to="/admin" className="text-primary underline">Go to Admin</Link>
    </div>
  );
}
