import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export type Permission =
  | "manageUsers"
  | "manageRoles"
  | "editContent"
  | "publishContent"
  | "manageSettings"
  | "manageMedia";

export type Role = {
  id: string;
  name: string;
  permissions: Permission[];
  system?: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  roleIds: string[];
};

export type AuthContextValue = {
  currentUser: User | null;
  users: User[];
  roles: Role[];
  hasPermission: (p: Permission) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  registerFirstAdmin: (name: string, email: string, password: string) => boolean;
  createRole: (name: string, permissions: Permission[]) => Role;
  updateRole: (role: Role) => void;
  deleteRole: (roleId: string) => void;
  createUser: (user: Omit<User, "id">) => User;
  updateUser: (user: User) => void;
  assignRoles: (userId: string, roleIds: string[]) => void;
  isSetupNeeded: boolean;
  // Invites API
  createInvite: (name: string, email: string, roleIds: string[]) => { token: string };
  getInvite: (token: string) => { name: string; email: string; roleIds: string[] } | null;
  acceptInvite: (token: string, password: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const USERS_KEY = "auth_users";
const ROLES_KEY = "auth_roles";
const SESSION_KEY = "auth_session";
const INVITES_KEY = "auth_invites";

function genId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

const DEFAULT_ROLES: Role[] = [
  {
    id: "role_admin",
    name: "Admin",
    permissions: [
      "manageUsers",
      "manageRoles",
      "editContent",
      "publishContent",
      "manageSettings",
      "manageMedia",
    ],
    system: true,
  },
  {
    id: "role_editor",
    name: "Editor",
    permissions: ["editContent", "publishContent", "manageMedia"],
    system: true,
  },
  {
    id: "role_viewer",
    name: "Viewer",
    permissions: [],
    system: true,
  },
];

// Invites
export type Invite = {
  id: string;
  token: string;
  name: string;
  email: string;
  roleIds: string[];
  accepted: boolean;
};

const DEFAULT_ADMIN_NAME = "thetzin";
const DEFAULT_ADMIN_EMAIL = "thetzin@innovix-solutions.com";
const DEFAULT_ADMIN_PASSWORD = "Innovix@123"; // You can change this later in the Users tab

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => load<User[]>(USERS_KEY, []));
  const [roles, setRoles] = useState<Role[]>(() => load<Role[]>(ROLES_KEY, DEFAULT_ROLES));
  const [currentUser, setCurrentUser] = useState<User | null>(() => load<User | null>(SESSION_KEY, null));
  const [invites, setInvites] = useState<Invite[]>(() => load<Invite[]>(INVITES_KEY, []));

  useEffect(() => save(USERS_KEY, users), [users]);
  useEffect(() => save(ROLES_KEY, roles), [roles]);
  useEffect(() => save(SESSION_KEY, currentUser), [currentUser]);
  useEffect(() => save(INVITES_KEY, invites), [invites]);

  // One-time seeding of the default admin so the setup form never appears publicly
  useEffect(() => {
    if (users.length === 0) {
      let adminRole = roles.find((r) => r.id === "role_admin");
      if (!adminRole) {
        adminRole = DEFAULT_ROLES[0];
        setRoles((prev) => [...prev, adminRole!]);
      }
      const seededAdmin: User = {
        id: genId("user"),
        name: DEFAULT_ADMIN_NAME,
        email: DEFAULT_ADMIN_EMAIL,
        password: DEFAULT_ADMIN_PASSWORD,
        roleIds: [adminRole!.id],
      };
      setUsers([seededAdmin]);
      // Do not auto-login; admin can log in via a gated login link
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isSetupNeeded = users.length === 0;

  const findRoleById = useCallback((id: string) => roles.find((r) => r.id === id), [roles]);

  const hasPermission = useCallback(
    (p: Permission) => {
      if (!currentUser) return false;
      const perms = new Set<Permission>();
      currentUser.roleIds.map(findRoleById).filter(Boolean).forEach((role) => {
        role!.permissions.forEach((perm) => perms.add(perm));
      });
      return perms.has(p);
    },
    [currentUser, findRoleById]
  );

  const login = (email: string, password: string) => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const registerFirstAdmin = (name: string, email: string, password: string) => {
    if (users.length > 0) return false;
    let adminRole = roles.find((r) => r.id === "role_admin");
    if (!adminRole) {
      adminRole = DEFAULT_ROLES[0];
      setRoles((prev) => [...prev, adminRole!]);
    }
    const admin: User = { id: genId("user"), name, email, password, roleIds: [adminRole!.id] };
    setUsers([admin]);
    setCurrentUser(admin);
    return true;
  };

  const createRole = (name: string, permissions: Permission[]) => {
    const role: Role = { id: genId("role"), name, permissions };
    setRoles((prev) => [...prev, role]);
    return role;
  };

  const updateRole = (role: Role) => {
    setRoles((prev) => prev.map((r) => (r.id === role.id ? role : r)));
  };

  const deleteRole = (roleId: string) => {
    setRoles((prev) => prev.filter((r) => r.id !== roleId || r.system));
  };

  const createUser = (user: Omit<User, "id">) => {
    const nu: User = { ...user, id: genId("user") };
    setUsers((prev) => [...prev, nu]);
    return nu;
  };

  const updateUser = (user: User) => {
    setUsers((prev) => prev.map((u) => (u.id === user.id ? user : u)));
    if (currentUser?.id === user.id) setCurrentUser(user);
  };

  const assignRoles = (userId: string, roleIds: string[]) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, roleIds } : u)));
  };

  // Invite-based onboarding
  const createInvite = (name: string, email: string, roleIds: string[]) => {
    const token = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
    const inv: Invite = { id: genId("invite"), token, name, email, roleIds, accepted: false };
    setInvites((prev) => [...prev, inv]);
    return { token };
  };

  const getInvite = (token: string) => {
    const inv = invites.find((i) => i.token === token && !i.accepted);
    if (!inv) return null;
    return { name: inv.name, email: inv.email, roleIds: inv.roleIds };
  };

  const acceptInvite = (token: string, password: string) => {
    const inv = invites.find((i) => i.token === token && !i.accepted);
    if (!inv) return false;
    const nu: User = { id: genId("user"), name: inv.name, email: inv.email, password, roleIds: inv.roleIds };
    setUsers((prev) => [...prev, nu]);
    setInvites((prev) => prev.map((i) => (i.id === inv.id ? { ...i, accepted: true } : i)));
    setCurrentUser(nu);
    return true;
  };

  const value: AuthContextValue = useMemo(
    () => ({
      currentUser,
      users,
      roles,
      hasPermission,
      login,
      logout,
      registerFirstAdmin,
      createRole,
      updateRole,
      deleteRole,
      createUser,
      updateUser,
      assignRoles,
      isSetupNeeded,
      createInvite,
      getInvite,
      acceptInvite,
    }),
    [currentUser, users, roles, hasPermission, invites]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const RequirePermission: React.FC<{ perm: Permission; children: React.ReactNode }> = ({ perm, children }) => {
  const { currentUser, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!currentUser) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`);
    } else if (!hasPermission(perm)) {
      navigate("/");
    }
  }, [currentUser, hasPermission, perm, navigate, location.pathname]);

  if (!currentUser || !hasPermission(perm)) return null;
  return <>{children}</>;
};