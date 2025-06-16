"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetPortal,
  SheetOverlay,
} from "@/components/ui/sheet";
import { Sidebar } from "@/components/layout/sidebar";
import { ReactElement, useState } from "react";
import { Avatar } from "../ui/avatar";
import { DropdownMenu } from "../ui/dropdown";
import { useAuth } from "@/contexts/AuthContext";

export function Topbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const [Anchor, setAnchor] = useState<(EventTarget & HTMLDivElement) | null>(
    null
  );
  const handleOpenMenu = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    setAnchor(e.currentTarget);
  };

  const menuElements = [
    {
      title: "Profile",
      onClick: () => console.log("Profile"),
    },
    {
      title: "Logout",
      onClick: () => logout(),
    },
  ];

  return (
    <div className="flex h-12 items-center justify-between bg-black px-4 md:px-6 md:justify-end">
      <div className="md:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-white"
              onClick={() => setOpen(!open)}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Sidebar</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 pt-10">
            <Sidebar />
          </SheetContent>
        </Sheet>
      </div>

      <DropdownMenu
        trigger={
          <div className="flex flex-row items-center cursor-pointer">
            <span className="text-white">{`${user?.firstname && user?.firstname[0]?.toUpperCase()}${user?.firstname?.slice(1)?.toLowerCase()} ${user?.lastname && user?.lastname[0]?.toUpperCase()}${user?.lastname?.slice(1)?.toLowerCase()}`}</span>
            <Avatar
              className={"w-7 h-7 bg-white ml-2"}
              firstName={user?.firstname}
              lastName={user?.lastname}
              src={user?.picture as string}
            />
          </div>
        }
        menuElements={menuElements}
      />
    </div>
  );
}
