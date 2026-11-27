
import { apiRequest } from "./api";

export const authService = {
  login: (data) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getMe: (signal) =>
    apiRequest("/auth/me", { signal }),

  logout: () =>
    apiRequest("/auth/logout", {
      method: "POST",
    }),
};
