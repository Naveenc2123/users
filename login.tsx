// pages/login.tsx
//
// Login page - mostly the same as App Router version.
//
// KEY DIFFERENCE:
//   App Router  → redirectTo: "/"   (used in server actions)
//   Pages Router → callbackUrl: "/" (used with client-side signIn)
//
// Both call signIn("credentials", { ... }) from "next-auth/react"
// so the client-side import is the same.

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router"; // ← next/router NOT next/navigation

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const router                  = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // signIn returns an object with { ok, error, url }
    // "credentials" = the provider name from authOptions
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,       // ← set to false so we can handle errors manually
                             //   if true, it redirects on both success AND failure
    });

    setLoading(false);

    if (result?.ok) {
      // Login succeeded → redirect to home page
      router.push("/");
    } else {
      // Login failed → show error message
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-blue-800">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        {/* Show error message if login failed */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email field */}
          <div>
            <label className="block text-sm font-medium">Email address</label>
            <div className="mt-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className="block w-full rounded-md px-3 py-1.5 text-base outline outline-1 outline-gray-300 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium">Password</label>
              <a href="#" className="text-sm font-semibold text-indigo-400 hover:text-blue-300">
                Forgot password?
              </a>
            </div>
            <div className="mt-2">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="block w-full rounded-md px-3 py-1.5 text-base outline outline-1 outline-gray-300 placeholder:text-gray-500 focus:outline-2 focus:outline-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Submit button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </div>
        </form>

        {/* Test credentials hint */}
        <div className="mt-6 p-3 bg-gray-50 rounded-lg text-xs text-gray-500">
          <p className="font-semibold mb-1">Test accounts:</p>
          <p>Ram1@yahoo.com / ram@123</p>
          <p>John2@yahoo.com / John2@123</p>
        </div>
      </div>
    </div>
  );
}
