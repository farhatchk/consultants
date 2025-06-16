"use client";

import React from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { usePathname } from "next/navigation";

interface RouteConfig {
  background: string;
  dynamic?: boolean;
}

const routeConfig: Record<string, RouteConfig> = {
  "/client/dashboard": { background: "gray-100" },
  "/user/client/": { background: "gray-100", dynamic: true },
  "/staff/dashboard": { background: "gray-100" },
  "/user/inbox": { background: "gray-100" },
};

const getBackground = (pathname: string): string => {
  for (const [path, config] of Object.entries(routeConfig)) {
    if (config.dynamic && pathname.startsWith(path)) {
      return config.background;
    }
    if (!config.dynamic && pathname === path) {
      return config.background;
    }
  }
  return "white";
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const background = getBackground(pathname || "");

  return (
    <div className="flex h-screen flex-col">
      <Topbar />
      <div className="flex flex-1 overflow-hidden">
        <div className="bg-white hidden md:block w-64 pt-2">
          <Sidebar />
        </div>
        <main className="flex-1 overflow-y-auto bg-gray-100 p-4">
          <div className={`bg-${background} p-2 h-full overflow-y-auto`}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
