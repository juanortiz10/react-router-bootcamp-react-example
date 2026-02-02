import { useEffect } from "react";

import { useAuthStore } from "~/store/auth";

export default function AuthProvider() {
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    const cleanup = initialize();
    return cleanup;
  }, [initialize]);

  return null;
}
