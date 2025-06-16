"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Loader,
  LoaderCircle,
  LockOpenIcon as LockClosedIcon,
} from "lucide-react";
import { useLogin } from "@consultant/operations/login/useLogin";
import { ApolloError } from "@apollo/client";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  userId: string;
  role: string;
  exp: number;
}

const defaultRoutes: { [key: string]: string } = {
  admin: "/admin/dashboard",
  user: "/user/dashboard",
  client: "/client/dashboard",
  staff: "/staff/dashboard",
};

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { login, loading } = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response = await login({ variables: { email, password } });
      const token = response.data.login;

      // Clear any existing token first to prevent race conditions
      localStorage.removeItem("token");

      // Set the new token
      localStorage.setItem("token", token);

      // Decode token and redirect based on role
      const decoded = jwtDecode<JwtPayload>(token);
      const redirectPath = defaultRoutes[decoded.role] || "/user/dashboard";

      // Use router.push instead of window.location.href to avoid potential issues
      router.push(redirectPath);
    } catch (err) {
      if (err instanceof ApolloError) {
        if (err.message.includes("Invalid credentials")) {
          setError("Veuillez vérifier votre adresse e-mail ou mot de passe.");
        } else if (err.message.includes("Failed to fetch")) {
          setError(
            "Le serveur est actuellement indisponible. Veuillez réessayer plus tard."
          );
        } else {
          setError("Une erreur est survenue. Veuillez réessayer.");
        }
      } else {
        setError("Une erreur inconnue est survenue. Veuillez réessayer.");
      }
    }
  };

  return (
    <Card className="border-0 shadow-none">
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Email address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm font-medium text-gray-700"
            >
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                Remember me
              </Label>
            </div>
            <a
              href="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot password?
            </a>
          </div>
          {error && <p className="text-red text-center text-sm">{error}</p>}
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <LoaderCircle className="h-4 w-4 mr-2 animate-spinL" />
            ) : (
              <LockClosedIcon className="h-4 w-4 mr-2" />
            )}
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
