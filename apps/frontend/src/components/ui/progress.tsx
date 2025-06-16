import * as React from "react";
import { twMerge } from "tailwind-merge";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, ...props }, ref) => (
    <div
      ref={ref}
      className={twMerge(
        "w-full h-2 bg-gray-200 rounded-full overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={twMerge(
          "h-full bg-primary transition-all duration-300 ease-in-out",
          className
        )}
        style={{ width: `${value}%` }}
      />
    </div>
  )
);
Progress.displayName = "Progress";

export { Progress };
