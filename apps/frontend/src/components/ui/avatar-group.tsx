"use client";

import type { UserType } from "@generatedTypes";
import { Avatar } from "./avatar";
import { useState } from "react";

export function AvatarGroup({
  users,
  className,
}: {
  users: UserType[];
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const hoverHeight = className?.split("h-")[1]?.split(" ")[0] || "10";
  return (
    <div className="flex items-center">
      {users.map((user, index) => (
        <div
          key={index}
          className={`
            flex
            items-center
              transition-all
              duration-300
            ${index !== 0 ? "-ml-1" : ""}
            ${hoveredIndex === index && "ml-0 mr-2"}
          `}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <Avatar
            firstName={user.firstname}
            src={user?.picture}
            lastName={user.lastname}
            className={`
              border-2
              relative
              border-black
              transition-all
              duration-300
              cursor-default
              z-50
              ${className}
            `}
          />

          {hoveredIndex === index && (
            <div
              className={`
              ml-[-19px]
              h-${hoverHeight}
              pl-6
              z-1
              bg-black
              rounded-r-full
              flex
              items-center
              px-3
              text-white
              text-sm
              whitespace-nowrap
              transition-all
              duration-300
              animate-in
              cursor-default
              fade-in
              slide-in-from-left-1
            `}
            >
              {user.firstname} {user.lastname}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
