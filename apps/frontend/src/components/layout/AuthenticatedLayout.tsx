"use client";

import React from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { AccessControlProvider } from "@/contexts/AccessContext";
import Layout from "./layout";
import { usePathname } from "next/navigation";

const AuthenticatedLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();

  const isAuthRoute = pathname ? !pathname.startsWith("/login") : false;
  return (
    <AuthProvider>
      <AccessControlProvider>
        {isAuthRoute ? <Layout>{children}</Layout> : children}
      </AccessControlProvider>
    </AuthProvider>
  );
};

export default AuthenticatedLayout;
