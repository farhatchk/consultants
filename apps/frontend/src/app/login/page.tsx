"use client";

import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="w-full max-w-md px-6 py-8 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Please sign in to your account
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
