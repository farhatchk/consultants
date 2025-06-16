"use client";

import Loading from "@/components/LoadingPage";
import React from "react";
import { useParams } from "next/navigation";
import { useGetStaffById } from "@consultant/operations/staff/useGetStaff";
import { Staff } from "@generatedTypes";
import StaffProfile from "./StaffProfile";

function Page() {
  const params = useParams();
  const id = params?.id as string;
  const { staff, loading, error } = useGetStaffById(id);

  return loading || error ? (
    <Loading />
  ) : (
    <StaffProfile staff={staff as Staff} />
  );
}

export default Page;
