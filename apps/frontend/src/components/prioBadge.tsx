"use client";

import React from "react";
import { Badge } from "./ui/badge";
import { twMerge } from "tailwind-merge";
import { taskImportanceColor, taskImportanceText } from "@/lib/utils";

function PrioBadge({
  option,
  className,
}: {
  option: string;
  className?: string;
}) {
  return (
    <Badge
      variant={"outline"}
      className={twMerge(
        "ml-auto font-semibold border-2 bg-white",
        "font-bold text-xs capitalize",
        className
      )}
      style={{
        borderColor: taskImportanceColor(option?.toLowerCase() as string)
          .border,
        color: taskImportanceColor(option?.toLowerCase() as string).text,
      }}
    >
      {taskImportanceText(option?.toLowerCase())}
    </Badge>
  );
}

export default PrioBadge;
