"use client";

import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Missions from "./Missions";
import RelatedTasks from "./RelatedTasks";
import { Avatar } from "../ui/avatar";
import { Client, CreateClientInput } from "@generatedTypes";
import SideSection from "./sideSection";
import CustomTabs from "../ui/customTabs";
import ClientDemands from "../clientDemands";
import { useUpdateClient } from "@consultant/operations/client/useUpdateClient";
import { toast } from "sonner";

export default function ClientProfile({ client }: { client: Client }) {
  const { updateClient } = useUpdateClient();

  const handleUpdateClient = async (
    section: string,
    updatedData: Record<string, string | number | undefined>
  ) => {
    try {
      const updateInput: CreateClientInput = {
        email: client.user.email,
        firstname: client.user.firstname,
        lastname: client.user.lastname,
        password: "", // This should be handled separately
        ...updatedData,
      };

      const { data } = await updateClient({
        variables: {
          updateClientId: client.id,
          updateClientInput: updateInput,
        },
      });

      if (data?.updateClient) {
        toast.success(`${section} updated successfully`);
      }
    } catch (error: unknown) {
      toast.error(
        `Failed to update ${section}: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  };

  const tabs = [
    { value: "demands", label: "Demandes" },
    { value: "missions", label: "Missions" },
    { value: "related-tasks", label: "Tâches associées" },
  ];
  const tabContent = [
    <ClientDemands key="sdemands" />,
    <Missions key="missions" clientId={"clientId"} />,
    <RelatedTasks key="related-tasks" clientId={"clientId"} />,
  ];
  return (
    <div className="h-full flex flex-col overflow-hidden gap-6">
      <CardHeader className="flex flex-row items-center space-x-4 bg-white rounded-2xl">
        <Avatar
          src={client?.user?.picture as string}
          firstName={client?.user?.firstname}
          lastName={client?.user?.lastname}
          className="rounded-full w-16 h-16"
        />
        <CardTitle className="text-2xl font-bold">
          {client?.user?.firstname} {client?.user?.lastname}
        </CardTitle>
      </CardHeader>

      <div className="flex-1 flex flex-row gap-4 overflow-hidden">
        <div className="w-[450px] flex-shrink-0 h-full overflow-y-auto bg-white rounded-2xl">
          <SideSection client={client} onUpdateClient={handleUpdateClient} />
        </div>

        <div className="flex-1 overflow-hidden bg-white rounded-2xl p-4 ">
          <CardContent className="h-full p-2">
            <CustomTabs
              tabs={tabs}
              defaultValue="demands"
              className="h-full flex flex-col"
              tabListClassName="grid w-full grid-cols-3"
              tabsContentClassName="h-full"
            >
              {tabContent}
            </CustomTabs>
          </CardContent>
        </div>
      </div>
    </div>
  );
}
