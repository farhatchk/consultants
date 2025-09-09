import React, { createContext, useContext, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./AuthContext"; // Import existing AuthContext

interface AccessControlProps {
  checkAccess: (pathname: string) => boolean;
  getCategories: () => Category[];
}

interface Category {
  name: string;
  href: string;
  subcategories?: Category[];
}

const AccessControlContext = createContext<AccessControlProps>({
  checkAccess: () => false,
  getCategories: () => [],
});

export const AccessControlProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, token } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const roleRoutes: { [key: string]: string[] } = {
    admin: ["/admin/*"],
    user: ["/user/*"],
    client: ["/client/*"],
    staff: ["/staff/*"],
  };

  const defaultRoutes: { [key: string]: string } = {
    admin: "/admin/dashboard",
    user: "/user/dashboard",
    client: "/client/dashboard",
    staff: "/staff/dashboard",
  };

  const roleCategories: { [key: string]: Category[] } = {
    admin: [
      { name: "Tableau de bord", href: "/admin/dashboard" },
      { name: "Clients", href: "/admin/clients" },
    ],
    user: [
      { name: "Tableau de bord", href: "/user/dashboard" },
      {
        name: "Tâches",
        href: "",
        subcategories: [
          { name: "Liste des tâches", href: "/user/tasks" },
          { name: "Tâches a valider", href: "/user/validations" },
        ],
      },
      { name: "Collaborateurs", href: "/user/staff" },
      { name: "Clients", href: "/user/clients" },
      { name: "Événements", href: "/user/events" },
      { name: "Déclaration mensuelle", href: "/user/monthlyDeclaration" },
      {
        name: "Vente",
        href: "",
        subcategories: [
          { name: "Devis", href: "/user/estimate" },
          { name: "Bon de commande", href: "/user/purchaseOrder" },
          { name: "Facture", href: "/user/invoice" },
          { name: "Facture d'avoir", href: "/user/invoiceRefund" },
        ],
      },
      {
        name: "Achat",
        href: "",
        subcategories: [
          { name: "Bon de commande achat", href: "/user/purchaseOrderAchat" },
          { name: "Facture achat", href: "/user/invoiceAchat" },
        ],
      },
      { name: "Chat", href: "/user/inbox" },
    ],
    staff: [
      { name: "Tableau de bord", href: "/staff/dashboard" },
      {
        name: "Tâches",
        href: "",
        subcategories: [
          { name: "Liste des tâches", href: "/staff/tasks" },
          { name: "Tâches a valider", href: "/staff/validations" },
        ],
      },
      { name: "Clients", href: "/staff/clients" },
      { name: "Événements", href: "/staff/events" },
      { name: "Chat", href: "/staff/inbox" },
    ],
    client: [
      { name: "Tableau de bord", href: "/client/dashboard" },
      { name: "Demandes", href: "/client/demands" },
    ],
  };

  const checkAccess = (pathname: string) => {
    if (!user) return false;

    const allowedRoutes = roleRoutes[user.role as string] || [];
    return allowedRoutes.some((route) => {
      if (route.endsWith("/*")) {
        return pathname.startsWith(route.replace("/*", ""));
      }
      return pathname === route;
    });
  };

  const getCategories = (): Category[] => {
    if (!user) return [];
    return roleCategories[user.role as string] || [];
  };

  useEffect(() => {
    if (token && user) {
      // Redirect to the dashboard if on the login page and token is valid
      if (pathname === "/login") {
        const defaultRoute = defaultRoutes[user.role as string] || "/";
        router.push(defaultRoute);
      }
    }
  }, [token, user, pathname, router]);

  useEffect(() => {
    if (user && pathname) {
      const hasAccess = checkAccess(pathname);

      if (!hasAccess) {
        const defaultRoute = defaultRoutes[user.role as string] || "/";
        router.push(defaultRoute); // Redirect unauthorized user
      }
    }
  }, [pathname, user]);

  return (
    <AccessControlContext.Provider value={{ checkAccess, getCategories }}>
      {children}
    </AccessControlContext.Provider>
  );
};

export const useAccessControl = () => useContext(AccessControlContext);
