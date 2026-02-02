import { create } from "zustand";
import type { Session, User } from "@supabase/supabase-js";

import { supabase } from "~/utils/supabase";

type AuthState = {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  initialize: () => () => void;
  signIn: (params: { email: string; password: string }) => Promise<{ error: string | null }>;
  signUp: (params: {
    email: string;
    password: string;
    fullName?: string;
  }) => Promise<{ error: string | null }>;
  signOut: () => Promise<{ error: string | null }>;
  clearError: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isLoading: true,
  error: null,

  initialize: () => {
    set({ isLoading: true, error: null });

    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) {
          set({ isLoading: false, error: error.message });
          return;
        }

        set({ session: data.session, user: data.session?.user ?? null, isLoading: false });
      })
      .catch((err: unknown) => {
        console.error("Error getting session", err);
        set({ isLoading: false, error: "No se pudo obtener la sesión" });
      });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, user: session?.user ?? null, isLoading: false });
    });

    return () => {
      data.subscription.unsubscribe();
    };
  },

  signIn: async ({ email, password }) => {
    set({ isLoading: true, error: null });

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      set({ isLoading: false, error: error.message });
      return { error: error.message };
    }

    set({ session: data.session, user: data.user, isLoading: false, error: null });
    return { error: null };
  },

  signUp: async ({ email, password, fullName }) => {
    set({ isLoading: true, error: null });

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: fullName
        ? {
            data: {
              full_name: fullName,
            },
          }
        : undefined,
    });

    if (error) {
      set({ isLoading: false, error: error.message });
      return { error: error.message };
    }

    set({ session: data.session, user: data.user, isLoading: false, error: null });
    return { error: null };
  },

  signOut: async () => {
    set({ isLoading: true, error: null });

    const { error } = await supabase.auth.signOut();

    if (error) {
      set({ isLoading: false, error: error.message });
      return { error: error.message };
    }

    set({ session: null, user: null, isLoading: false, error: null });
    return { error: null };
  },

  clearError: () => set({ error: null }),
}));
