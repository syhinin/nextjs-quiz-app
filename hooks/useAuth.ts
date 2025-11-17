import { useState, useEffect } from "react";
import { ID, OAuthProvider } from "appwrite";
import type { Models } from "appwrite";
import { useRouter } from "next/navigation";

import { account } from "../lib/appwrite";

export function useAuth() {
  const [currentUser, setCurrentUser] =
    useState<Models.User<Models.Preferences> | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const register = async (email: string, password: string): Promise<void> => {
    await account.create({
      userId: ID.unique(),
      email,
      password,
    });
    await login(email, password);
  };

  const login = async (email: string, password: string): Promise<void> => {
    try {
      setLoading(true);
      await account.createEmailPasswordSession({ email, password });
      await getCurrentUser();
      router.push("/");
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<void> => {
    try {
      account.createOAuth2Session({
        provider: OAuthProvider.Google,
        success: `${window.location.origin}/`,
        failure: `${window.location.origin}/auth`,
      });
    } catch (error) {
      console.error("Google login error:", error);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setLoading(true);
      await account.deleteSession({ sessionId: "current" });
      setCurrentUser(null);
      router.push("/");
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async () => {
    try {
      const user = await account.get();
      setCurrentUser(user);
    } catch (error) {
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  return {
    currentUser,
    loading,
    login,
    logout,
    register,
    loginWithGoogle,
  };
}
