"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import api from "@/lib/api";

export type User = {
  id: string;
  name: string;
  email: string;
  photoURL: string;
  role: "customer" | "manager" | "admin";
  storeName: string;
};

type RegisterData = {
  name: string;
  email: string;
  photoURL: string;
  password: string;
  role: "customer" | "manager";
};

type AuthValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  googleLogin: (
    credential: string,
    role: "customer" | "manager",
  ) => Promise<User>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data.user);
    return res.data.user as User;
  };

  const googleLogin = async (
    credential: string,
    role: "customer" | "manager",
  ) => {
    const res = await api.post("/auth/google", { credential, role });
    setUser(res.data.user);
    return res.data.user as User;
  };

  const register = async (data: RegisterData) => {
    await api.post("/auth/register", data);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        googleLogin,
        register,
        logout,
        updateUser: setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
