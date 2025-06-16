"use client";

import Home from "@/app/user/tasks/page";

interface RelatedTasksProps {
  clientId: string;
}

export default function TachesAssociees({ clientId }: RelatedTasksProps) {
  return (
    <div className="h-full">
      <Home />
    </div>
  );
}
