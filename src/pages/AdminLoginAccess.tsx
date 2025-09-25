import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLoginAccess() {
  const navigate = useNavigate();
  useEffect(() => {
    try { sessionStorage.setItem('login_access_granted', '1'); } catch {}
    navigate('/login?redirect=/admin', { replace: true });
  }, [navigate]);
  return null;
}