import { createContext, useContext, useState } from "react";

export const ROLES = { VIEWER: "viewer", EDITOR: "editor", ADMIN: "admin" };

export const ROLE_META = {
  viewer: { label: "Viewer", description: "Read-only access",       color: "text-slate-500", icon: "👁" },
  editor: { label: "Editor", description: "Can edit transactions",  color: "text-amber-600", icon: "✏️" },
  admin:  { label: "Admin",  description: "Full access",            color: "text-sky-500",   icon: "🔑" },
};

const PERMISSIONS = {
  viewer: ["view"],
  editor: ["view", "edit"],
  admin:  ["view", "edit", "add", "delete", "export", "manage_budget"],
};

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [role, setRole] = useState("admin");

  function can(action) {
    return PERMISSIONS[role]?.includes(action) ?? false;
  }

  return (
    <RoleContext.Provider value={{ role, setRole, can, ROLES, ROLE_META }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be inside RoleProvider");
  return ctx;
}
