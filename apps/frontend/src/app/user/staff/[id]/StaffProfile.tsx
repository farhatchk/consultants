"use staff";

import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Staff } from "@generatedTypes";
import CustomTabs from "@/components/ui/customTabs";
import RelatedTasks from "@/components/clientProfile/RelatedTasks";
import EnhancedEmployeeTimesheet from "@/components/timesheet/timesheet";

export default function StaffProfile({ staff }: { staff: Staff }) {
  const tabs = [
    { value: "timesheet", label: "Feuille de temps" },
    { value: "events", label: "Événements" },
    { value: "workinghours", label: "Heures de travail" },
  ];
  const tabContent = [
    <EnhancedEmployeeTimesheet key="timesheet" employeeId={staff.id} />,
    <RelatedTasks key="related-tasks" clientId={"clientId"} />,
    <div key="workinghours" />,
  ];
  return (
    <div className="h-full flex flex-col overflow-hidden gap-6">
      <CardHeader className="flex flex-row items-center space-x-4 bg-white rounded-2xl">
        <Avatar
          src={staff?.user?.picture as string}
          firstName={staff?.user?.firstname}
          lastName={staff?.user?.lastname}
          className="rounded-full w-16 h-16"
        />
        <CardTitle className="text-2xl font-bold">
          {staff?.user?.firstname} {staff?.user?.lastname}
        </CardTitle>
      </CardHeader>
      <div className="flex-1 overflow-hidden bg-white rounded-2xl p-4 ">
        <CardContent className="h-full p-2">
          <CustomTabs
            tabs={tabs}
            defaultValue="timesheet"
            className="h-full flex flex-col"
            tabListClassName="grid w-full grid-cols-3"
            tabsContentClassName="h-full"
          >
            {tabContent}
          </CustomTabs>
        </CardContent>
      </div>
    </div>
  );
}
