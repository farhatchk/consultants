"use client";

import { useState } from "react";
import ClientDemands from "./clientDemands";

export type DemandStatus = "pending" | "in progress" | "finished";

export interface Demand {
  id: string;
  text: string;
  status: DemandStatus;
  createdAt: Date;
}

const initialDemands: Demand[] = [
  {
    id: "1",
    text: "Need a website redesign for our company. We want a modern look that reflects our brand values and improves user experience.",
    status: "pending",
    createdAt: new Date("2023-06-01"),
  },
  {
    id: "2",
    text: "Develop a mobile app for our service. The app should have features like user authentication, push notifications, and integration with our existing API.",
    status: "in progress",
    createdAt: new Date("2023-05-15"),
  },
  {
    id: "3",
    text: "Create a marketing campaign for our new product. We need a comprehensive strategy including social media, email marketing, and content creation.",
    status: "finished",
    createdAt: new Date("2023-04-20"),
  },
  {
    id: "4",
    text: "Implement a customer feedback system. We want to gather and analyze customer feedback to improve our products and services.",
    status: "pending",
    createdAt: new Date("2023-05-30"),
  },
  {
    id: "5",
    text: "Optimize our e-commerce platform for better performance and conversion rates.",
    status: "in progress",
    createdAt: new Date("2023-05-10"),
  },
  {
    id: "6",
    text: "Create a marketing campaign for our new product. We need a comprehensive strategy including social media, email marketing, and content creation.",
    status: "finished",
    createdAt: new Date("2023-04-20"),
  },
  {
    id: "7",
    text: "Implement a customer feedback system. We want to gather and analyze customer feedback to improve our products and services.",
    status: "pending",
    createdAt: new Date("2023-05-30"),
  },
  {
    id: "8",
    text: "Optimize our e-commerce platform for better performance and conversion rates.",
    status: "in progress",
    createdAt: new Date("2023-05-10"),
  },
  {
    id: "9",
    text: "Create a marketing campaign for our new product. We need a comprehensive strategy including social media, email marketing, and content creation.",
    status: "finished",
    createdAt: new Date("2023-04-20"),
  },
  {
    id: "10",
    text: "Implement a customer feedback system. We want to gather and analyze customer feedback to improve our products and services.",
    status: "pending",
    createdAt: new Date("2023-05-30"),
  },
  {
    id: "11",
    text: "Optimize our e-commerce platform for better performance and conversion rates.",
    status: "in progress",
    createdAt: new Date("2023-05-10"),
  },
  {
    id: "12",
    text: "Create a marketing campaign for our new product. We need a comprehensive strategy including social media, email marketing, and content creation.",
    status: "finished",
    createdAt: new Date("2023-04-20"),
  },
  {
    id: "13",
    text: "Implement a customer feedback system. We want to gather and analyze customer feedback to improve our products and services.",
    status: "pending",
    createdAt: new Date("2023-05-30"),
  },
  {
    id: "14",
    text: "Optimize our e-commerce platform for better performance and conversion rates.",
    status: "in progress",
    createdAt: new Date("2023-05-10"),
  },
  {
    id: "15",
    text: "Create a marketing campaign for our new product. We need a comprehensive strategy including social media, email marketing, and content creation.",
    status: "finished",
    createdAt: new Date("2023-04-20"),
  },
  {
    id: "16",
    text: "Implement a customer feedback system. We want to gather and analyze customer feedback to improve our products and services.",
    status: "pending",
    createdAt: new Date("2023-05-30"),
  },
  {
    id: "17",
    text: "Optimize our e-commerce platform for better performance and conversion rates.",
    status: "in progress",
    createdAt: new Date("2023-05-10"),
  },
];

export default function Home() {
  const [demands, setDemands] = useState<Demand[]>(initialDemands);

  const handleOpenMission = (demandId: string) => {
    console.log(`Opening mission for demand ${demandId}`);
  };

  return (
    <main className="container mx-auto h-full">
      <ClientDemands demands={demands} onOpenMission={handleOpenMission} />
    </main>
  );
}
