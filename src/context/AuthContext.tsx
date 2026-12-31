"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { authClient, AuthRequestError, assertAuthSuccess } from "@/lib/auth-client";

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

type AuthUserPayload = {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  photoURL?: string | null;
  role?: string | null;
  storeName?: string | null;
  isActive?: boolean | null;
};

const AuthContext = createContext<AuthValue | null>(null);

const mapUser = (raw: AuthUserPayload): User => ({
  id: String(raw.id || ""),
  name: raw.name || "",
  email: raw.email || "",
  photoURL: raw.image ?? raw.photoURL ?? "",
  role:
    raw.role === "admin" || raw.role === "manager" ? raw.role : "customer",
  storeName: raw.storeName || "",
});

const requireUser = (raw: AuthUserPayload | null | undefined): User => {
  if (!raw?.id) {
    throw new AuthRequestError({ message: "Something went wrong" });
  }
  if (raw.isActive === false) {
    throw new AuthRequestError({
      message: "Your account has been deactivated",
      status: 403,
    });
  }
  return mapUser(raw);
};

const mapGoogleError = (error: unknown) => {
  const value =
    error && typeof error === "object"
      ? (error as { code?: string; status?: number; message?: string })
      : {};
  if (value.code === "EMAIL_NOT_VERIFIED") {
    return new AuthRequestError({
      message: "Your Google email is not verified",
      code: value.code,
      status: 403,
    });
  }
  if (value.status === 404 || value.code === "PROVIDER_NOT_FOUND") {
    return new AuthRequestError({
      message: "Google sign-in is not available",
      code: value.code,
      status: 400,
    });
  }
  if (
    value.status === 403 &&
    value.message === "Your account has been deactivated"
  ) {
    return new AuthRequestError(value);
  }
  if (value.status === 401) {
    return new AuthRequestError({
      message: "Google sign-in could not be verified",
      code: value.code,
      status: 401,
    });
  }
  return new AuthRequestError(error);
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authClient
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        const raw = data?.user as AuthUserPayload | undefined;
        if (raw?.id && raw.isActive !== false) setUser(mapUser(raw));
        else setUser(null);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    const { data, error } = await authClient.signIn.email({
      email,
      password,
    });
    assertAuthSuccess(error);
    const nextUser = requireUser(data?.user as AuthUserPayload | undefined);
    setUser(nextUser);
    return nextUser;
  };

  const googleLogin = async (
    credential: string,
    role: "customer" | "manager",
  ) => {
    const { data, error } = await authClient.signIn.social({
      provider: "google",
      idToken: { token: credential },
      additionalData: { role },
    });
    if (error) throw mapGoogleError(error);
    const payload = data as { user?: AuthUserPayload } | null;
    const nextUser = requireUser(payload?.user);
    setUser(nextUser);
    return nextUser;
  };

  const register = async (data: RegisterData) => {
    const { error } = await authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
      image: data.photoURL || undefined,
      role: data.role,
    } as Parameters<typeof authClient.signUp.email>[0]);
    assertAuthSuccess(error);
  };

  const logout = async () => {
    const { error } = await authClient.signOut();
    assertAuthSuccess(error);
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
