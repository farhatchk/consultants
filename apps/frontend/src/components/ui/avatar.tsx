"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { twMerge } from "tailwind-merge";
import { Maybe } from "@generatedTypes";

interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  firstName?: string;
  lastName?: string;
  src?: Maybe<string> | undefined;
  textClassName?: string;
}

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(({ className, textClassName, src, firstName, lastName, ...props }, ref) => {
  const initials = `${firstName?.[0] || ""}${
    lastName?.[0] || ""
  }`.toUpperCase();
  return (
    <AvatarPrimitive.Root
      ref={ref}
      className={twMerge(
        "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full items-center justify-center bg-gray-200 text-gray-800 font-bold",
        className
      )}
      {...props}
    >
      {src ? (
        <AvatarPrimitive.Image
          src={src}
          className="object-cover w-full h-full"
          alt={`${firstName} ${lastName}`}
        />
      ) : (
        <span className={textClassName}>{initials}</span>
      )}
    </AvatarPrimitive.Root>
  );
});
Avatar.displayName = AvatarPrimitive.Root.displayName;

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={twMerge("aspect-square h-full w-full", className)}
    {...props}
  />
));
AvatarImage.displayName = AvatarPrimitive.Image.displayName;

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={twMerge(
      "flex h-full w-full items-center justify-center rounded-full bg-muted",
      className
    )}
    {...props}
  />
));
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

export { Avatar, AvatarImage, AvatarFallback };
