"use client";

import ClientProfile from "@/components/clientProfile/ClientProfile";
import Loading from "@/components/LoadingPage";
import React from "react";
import { useParams } from "next/navigation";
import { useGetClient } from "@consultant/operations/client/useGetClient";
import { Client } from "@generatedTypes";

function Page() {
  const params = useParams();
  const id = params?.id as string;
  const { client, loading, error } = useGetClient(id);

  return loading || error ? (
    <Loading />
  ) : (
    <ClientProfile client={client as Client} />
  );
}

export default Page;
