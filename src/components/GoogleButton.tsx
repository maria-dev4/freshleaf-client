"use client";

import { useCallback, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { useGoogleOAuth } from "@react-oauth/google";
import type {
  CredentialResponse,
  GsiButtonConfiguration,
} from "@react-oauth/google";
import { User, useAuth } from "@/context/AuthContext";
import { getErrorMessage } from "@/lib/utils";

type GoogleIdentityApi = {
  initialize: (config: {
    client_id: string;
    callback: (response: CredentialResponse) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: GsiButtonConfiguration & { locale?: string },
  ) => void;
};

type GoogleIdentityWindow = Window & {
  google?: { accounts?: { id?: GoogleIdentityApi } };
  __freshleafGoogleIdentity?: {
    initialized: boolean;
    callback?: (response: CredentialResponse) => void;
  };
};

function getGoogleIdentity() {
  return (window as GoogleIdentityWindow).google?.accounts?.id;
}

function initializeGoogleIdentity(
  clientId: string,
  callback: (response: CredentialResponse) => void,
) {
  const googleIdentity = getGoogleIdentity();
  if (!googleIdentity || !clientId) return;

  const win = window as GoogleIdentityWindow;
  const state = (win.__freshleafGoogleIdentity ??= { initialized: false });
  state.callback = callback;
  if (state.initialized) return;

  googleIdentity.initialize({
    client_id: clientId,
    callback: (response) => state.callback?.(response),
  });
  state.initialized = true;
}

export default function GoogleButton({
  role = "customer",
  onDone,
}: {
  role?: "customer" | "manager";
  onDone: (user: User) => void;
}) {
  const { googleLogin } = useAuth();
  const { clientId, scriptLoadedSuccessfully } = useGoogleOAuth();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasClientId = Boolean(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

  const handleCredential = useCallback(
    async (response: CredentialResponse) => {
      if (!response.credential) {
        toast.error("Google sign-in was cancelled or failed");
        return;
      }
      try {
        const user = await googleLogin(response.credential, role);
        toast.success(`Welcome, ${user.name}`);
        onDone(user);
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    },
    [googleLogin, onDone, role],
  );

  useEffect(() => {
    if (!hasClientId || !scriptLoadedSuccessfully) return;
    initializeGoogleIdentity(clientId, handleCredential);
  }, [clientId, handleCredential, hasClientId, scriptLoadedSuccessfully]);

  useEffect(() => {
    const container = containerRef.current;
    if (!hasClientId || !scriptLoadedSuccessfully || !container) return;

    const googleIdentity = getGoogleIdentity();
    if (!googleIdentity) return;

    container.replaceChildren();
    googleIdentity.renderButton(container, {
      type: "standard",
      theme: "outline",
      size: "large",
      text: "continue_with",
      shape: "pill",
      width: "320",
      locale: "en",
    });

    return () => container.replaceChildren();
  }, [hasClientId, scriptLoadedSuccessfully]);

  if (!hasClientId) return null;

  return (
    <div className="flex justify-center">
      <div ref={containerRef} style={{ height: 40 }} />
    </div>
  );
}
