import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";
import { API_URL } from "./api";

// Better Auth client instance with JWT support
export const authClient = createAuthClient({
  baseURL: API_URL,
  plugins: [jwtClient()],
});

export const { signIn, signUp, signOut, useSession } = authClient;

// Protected API call er jonno JWT token ana
export async function getAuthToken() {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    return null;
  }

  return data.token;
}
