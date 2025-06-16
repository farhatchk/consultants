import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Itabs {
  value: string;
  label: string;
}

interface CustomTabsProps {
  tabs: string[] | Itabs[];
  children: React.ReactNode[];
  defaultValue: string;
  className?: string;
  tabListClassName?: string;
  tabsContentClassName?: string;
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabs,
  children,
  defaultValue,
  className = "",
  tabListClassName = "",
  tabsContentClassName = "",
}) => {
  const isObjectArray = (tabs: string[] | Itabs[]): tabs is Itabs[] =>
    typeof tabs[0] === "object";

  return (
    <Tabs
      defaultValue={defaultValue}
      className={`h-full flex flex-col overflow-hidden ${className}`}
    >
      <TabsList className={`grid w-full ${tabListClassName}`}>
        {isObjectArray(tabs)
          ? tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))
          : tabs.map((tab) => (
              <TabsTrigger key={tab} value={tab}>
                {tab}
              </TabsTrigger>
            ))}
      </TabsList>

      {isObjectArray(tabs)
        ? tabs.map((tab, index) => (
            <TabsContent
              key={tab.value}
              value={tab.value}
              className={`h-full overflow-hidden ${tabsContentClassName}`}
            >
              {children[index]}
            </TabsContent>
          ))
        : tabs.map((tab, index) => (
            <TabsContent
              key={tab}
              value={tab}
              className={`h-full overflow-hidden ${tabsContentClassName}`}
            >
              {children[index]}
            </TabsContent>
          ))}
    </Tabs>
  );
};

export default CustomTabs;
