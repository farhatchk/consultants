"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";

interface PopoverProps {
  anchor: HTMLElement | null;
  children: React.ReactNode;
  position?:
    | "bottom-left"
    | "bottom-right"
    | "top-left"
    | "top-right"
    | "right-start"
    | "right-end"
    | "left-start"
    | "left-end";

  className?: string;
  sideOffset?: number;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Popover: React.FC<PopoverProps> = ({
  anchor,
  children,
  position = "bottom-left",
  className,
  sideOffset = 4,
  open,
  onOpenChange,
}) => {
  const [styles, setStyles] = React.useState<React.CSSProperties>({});
  const popoverRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (anchor && open) {
      const rect = anchor.getBoundingClientRect();
      const calculatedStyles: React.CSSProperties = {
        position: "fixed",
        zIndex: 50,
      };

      switch (position) {
        case "bottom-left":
          calculatedStyles.top = `${rect.bottom + sideOffset}px`;
          calculatedStyles.left = `${rect.left}px`;
          break;
        case "bottom-right":
          calculatedStyles.top = `${rect.bottom + sideOffset}px`;
          calculatedStyles.right = `${window.innerWidth - rect.right}px`;
          break;
        case "top-left":
          calculatedStyles.bottom = `${window.innerHeight - rect.top + sideOffset}px`;
          calculatedStyles.left = `${rect.left}px`;
          break;
        case "top-right":
          calculatedStyles.bottom = `${window.innerHeight - rect.top + sideOffset}px`;
          calculatedStyles.right = `${window.innerWidth - rect.right}px`;
          break;
        case "bottom-left":
          calculatedStyles.top = `${rect.bottom + sideOffset}px`;
          calculatedStyles.left = `${rect.left}px`;
          break;
        case "bottom-right":
          calculatedStyles.top = `${rect.bottom + sideOffset}px`;
          calculatedStyles.right = `${window.innerWidth - rect.right}px`;
          break;
        case "top-left":
          calculatedStyles.bottom = `${window.innerHeight - rect.top + sideOffset}px`;
          calculatedStyles.left = `${rect.left}px`;
          break;
        case "top-right":
          calculatedStyles.bottom = `${window.innerHeight - rect.top + sideOffset}px`;
          calculatedStyles.right = `${window.innerWidth - rect.right}px`;
          break;
        case "right-start":
          calculatedStyles.top = `${rect.bottom - 16}px`;
          calculatedStyles.left = `${rect.right + sideOffset}px`;
          break;
        case "right-end":
          calculatedStyles.top = `${rect.top}px`;
          calculatedStyles.left = `${rect.right + sideOffset}px`;
          break;
        case "left-start":
          calculatedStyles.top = `${rect.bottom - 16}px`;
          calculatedStyles.right = `${window.innerWidth - rect.left + sideOffset}px`;
          break;
        case "left-end":
          calculatedStyles.top = `${rect.top}px`;
          calculatedStyles.right = `${window.innerWidth - rect.left + sideOffset}px`;
          break;
      }

      setStyles(calculatedStyles);
    }
  }, [anchor, position, sideOffset, open]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        anchor &&
        !anchor.contains(event.target as Node) &&
        open
      ) {
        onOpenChange?.(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [anchor, open, onOpenChange]);

  if (!anchor || !open) return null;

  return createPortal(
    <div
      ref={popoverRef}
      style={styles}
      className={twMerge(
        "w-72 rounded-md border bg-white p-4 shadow-md",
        "animate-in fade-in-0 zoom-in-95",
        className
      )}
    >
      {children}
    </div>,
    document.body
  );
};

export default Popover;
