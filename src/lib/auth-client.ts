import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();

export type AuthClientError = {
  message?: string;
  code?: string;
  status?: number;
  statusText?: string;
};

export class AuthRequestError extends Error {
  code?: string;
  status?: number;
  statusText?: string;

  constructor(error?: unknown) {
    const value =
      error && typeof error === "object"
        ? (error as AuthClientError)
        : ({} as AuthClientError);
    super(value.message || "Something went wrong");
    this.name = "AuthRequestError";
    this.code = value.code;
    this.status = value.status;
    this.statusText = value.statusText;
  }
}

export const assertAuthSuccess = (error: unknown) => {
  if (error) throw new AuthRequestError(error);
};
