import * as React from "react";
import { twMerge } from "tailwind-merge";

interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The orientation of the separator.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * The decorative state of the separator. When true, it's considered purely visual and hidden from screen readers.
   * @default true
   */
  decorative?: boolean;
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  (
    { className, orientation = "horizontal", decorative = true, ...props },
    ref
  ) => {
    const ariaProps = decorative
      ? {
          role: "none",
          "aria-hidden": true,
        }
      : {
          role: "separator",
          "aria-orientation": orientation,
        };

    return (
      <div
        ref={ref}
        className={twMerge(
          "shrink-0 bg-border",
          orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
          className
        )}
        {...ariaProps}
        {...props}
      />
    );
  }
);

Separator.displayName = "Separator";

export { Separator };
