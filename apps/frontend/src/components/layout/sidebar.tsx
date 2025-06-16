"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useAuth } from "@/contexts/AuthContext";
import { useAccessControl } from "@/contexts/AccessContext";

export function Sidebar() {
  const pathname = usePathname();
  const { getCategories } = useAccessControl();
  const [openCategories, setOpenCategories] = useState<string[]>([]);
  const { logout } = useAuth();

  const toggleCategory = (categoryName: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((name) => name !== categoryName)
        : [...prev, categoryName]
    );
  };
  const categories = getCategories();

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex-1 overflow-y-auto py-4">
        {categories.map((category) => (
          <div key={category.name}>
            {!category.subcategories ? (
              <Link
                href={category.href ?? "/"}
                className={`flex w-full items-center justify-between px-4 py-2 text-left text-black font-medium text-md`}
              >
                {category.name}
              </Link>
            ) : (
              <Collapsible
                open={openCategories.includes(category.name)}
                onOpenChange={() => toggleCategory(category.name)}
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex w-full items-center justify-between px-4 py-2 text-left rounded-none text-black font-medium text-md"
                  >
                    {category.name}
                    {openCategories.includes(category.name) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-1">
                  {category.subcategories.map((subcategory) => (
                    <Link
                      key={subcategory.href}
                      href={subcategory.href}
                      className={`block px-8 py-2 text-sm text-gray-600 hover:bg-gray-50 ${
                        pathname === subcategory.href
                          ? "bg-gray-200 font-medium"
                          : ""
                      }`}
                    >
                      {subcategory.name}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            )}
          </div>
        ))}
      </div>
      <div className="border-t p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-black"
          asChild
          onClick={logout}
        >
          <div className="flex items-center">
            <LogOut className="mr-2 h-4 w-4 text-black" />
            Logout
          </div>
        </Button>
      </div>
    </div>
  );
}
