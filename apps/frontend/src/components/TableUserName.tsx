"use client";
import React from "react";
import { Avatar } from "./ui/avatar";

function TableUserName({
  image,
  firstName,
  lastName,
}: {
  image?: string;
  firstName: string;
  lastName: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Avatar
        src={image}
        firstName={firstName}
        lastName={lastName}
        className="w-8 h-8 rounded-full"
      />
      <span>
        {firstName} {lastName}
      </span>
    </div>
  );
}

export default TableUserName;
