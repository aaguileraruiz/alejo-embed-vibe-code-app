"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface User {
  externalId: string;
  name: string;
  /** Multi-option user attribute for Omni RLS (Admin > User Attributes > brand). */
  brand?: string[];
}

interface UserContextType {
  user: User | null;
  login: (externalId: string, name: string, brand?: string[]) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  // Reset state on mount to ensure a clean demo environment
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("omni_demo_user");
    }
  }, []);

  const login = (externalId: string, name: string, brand?: string[]) => {
    const newUser = { externalId, name, ...(brand?.length ? { brand } : {}) };
    setUser(newUser);
    router.push("/");
  };

  const logout = () => {
    setUser(null);
    router.push("/login");
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}