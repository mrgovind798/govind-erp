import { create } from "zustand";

interface AuthState {
  username: string;
  password: string;
  organization: string;

  token: string;

  isAuthenticated: boolean;
  isLoading: boolean;

  setUsername: (username: string) => void;
  setPassword: (password: string) => void;
  setOrganization: (organization: string) => void;

  login: (token: string) => void;
  logout: () => void;

  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  username: "",
  password: "",
  organization: "",

  token: "",

  isAuthenticated: false,
  isLoading: false,

  setUsername: (username) => set({ username }),

  setPassword: (password) => set({ password }),

  setOrganization: (organization) => set({ organization }),

  login: (token) =>
    set({
      token,
      isAuthenticated: true,
    }),

  logout: () =>
    set({
      username: "",
      password: "",
      organization: "",
      token: "",
      isAuthenticated: false,
    }),

  setLoading: (loading) => set({ isLoading: loading }),
}));