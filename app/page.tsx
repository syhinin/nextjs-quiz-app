import { getAuthSession } from "@/lib/nextAuth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await getAuthSession();

  // If user is logged in, redirect to dashboard
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900">
          Welcome to Next.js Auth
        </h1>
        <p className="mb-8 text-xl text-gray-600">
          Secure authentication with NextAuth.js, Google OAuth, and Credentials
        </p>
      </div>
    </div>
  );
}
