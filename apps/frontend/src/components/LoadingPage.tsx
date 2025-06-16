"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-full bg-transparent">
      <div className="relative w-24 h-24">
        <div className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-t-4 border-r-4 border-blue-500 animate-spinL"></div>
        <div className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-b-4 border-l-4 border-purple-500 animate-spinR"></div>
      </div>
    </div>
  );
}
