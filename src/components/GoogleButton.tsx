"use client";

import toast from "react-hot-toast";
import { GoogleLogin } from "@react-oauth/google";
import { User, useAuth } from "@/context/AuthContext";
import { getErrorMessage } from "@/lib/utils";

export default function GoogleButton({
  role = "customer",
  onDone,
}: {
  role?: "customer" | "manager";
  onDone: (user: User) => void;
}) {
  const { googleLogin } = useAuth();

  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) return null;

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={async (response) => {
          if (!response.credential) return;
          try {
            const user = await googleLogin(response.credential, role);
            toast.success(`Welcome, ${user.name}`);
            onDone(user);
          } catch (error) {
            toast.error(getErrorMessage(error));
          }
        }}
        onError={() => toast.error("Google sign-in was cancelled or failed")}
        shape="pill"
        text="continue_with"
        width="320"
      />
    </div>
  );
}
