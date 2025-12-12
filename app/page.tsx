"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Page() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // 🚀 Auto redirect if already logged in
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) router.push("/home");
    });
  }, []);

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      await signInWithEmailAndPassword(auth, email, password);

      setSuccess("Login Successful!");

      // 🔥 Redirect to home after login
      setTimeout(() => router.push("/home"), 800);
    } catch (error: any) {
      alert(error.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-2xl font-bold text-center mb-6">Welcome Back</h1>

        {success && (
          <div className="bg-green-500 text-white p-2 text-center rounded-lg mb-4">
            {success}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block mb-1 font-medium text-gray-800">Email</label>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg text-gray-800 focus:ring-2 focus:ring-[#EC8620]"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-800">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg text-gray-800 focus:ring-2 focus:ring-[#EC8620]"
              required
            />
          </div>

          {/* Show Password + Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-gray-800 text-sm font-medium">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                className="w-4 h-4 accent-[#EC8620]"
              />
              Show Password
            </label>

            <a href="/forgot-password" className="text-[#EC8620] text-sm hover:underline">
              Forgot Password?
            </a>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full mt-3 flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Log In"
            )}
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="/register" className="text-[#EC8620] font-medium hover:underline">
            Sign Up
          </a>
        </p>

      </div>
    </div>
  );
}
