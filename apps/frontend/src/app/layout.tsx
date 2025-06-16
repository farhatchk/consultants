"use client";

import "./globals.css";
import ApolloProviderWrapper from "@/contexts/ApolloProviderWrapper";
import AuthenticatedLayout from "@/components/layout/AuthenticatedLayout";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ApolloProviderWrapper>
          <AuthenticatedLayout>{children}</AuthenticatedLayout>
        </ApolloProviderWrapper>
      </body>
    </html>
  );
}
