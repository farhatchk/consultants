"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
	ArrowDownIcon,
	ArrowRightIcon,
	ArrowUpIcon,
	DollarSign,
	Receipt,
	Users
} from "lucide-react";
import Link from "next/link";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle
} from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";

// Sample data - replace with real data from your backend
const data = [
	{
		month: "Jan",
		revenue: 2400,
		expenses: 1398
	},
	{
		month: "Feb",
		revenue: 1398,
		expenses: 2800
	},
	{
		month: "Mar",
		revenue: 9800,
		expenses: 2908
	},
	{
		month: "Apr",
		revenue: 3908,
		expenses: 2800
	},
	{
		month: "May",
		revenue: 4800,
		expenses: 2600
	},
	{
		month: "Jun",
		revenue: 3800,
		expenses: 2900
	},
	{
		month: "Jul",
		revenue: 4300,
		expenses: 2100
	}
];

const transactions = [
	{
		id: "1",
		amount: 1200,
		status: "completed",
		description: "Office Supplies",
		date: "2024-02-20"
	},
	{
		id: "2",
		amount: 5000,
		status: "completed",
		description: "Client Payment - ABC Corp",
		date: "2024-02-19"
	},
	{
		id: "3",
		amount: -2500,
		status: "completed",
		description: "Monthly Rent",
		date: "2024-02-18"
	},
	{
		id: "4",
		amount: -150,
		status: "pending",
		description: "Utility Bill",
		date: "2024-02-17"
	}
];

export default function DashboardPage() {
	return (
		<div className="flex-1 h-full space-y-4 p-4 md:p-8 pt-6 bg-background">
			<Tabs defaultValue="overview" className="space-y-4">
				<TabsContent value="overview" className="space-y-4">
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						<Card className="border border-zinc-200">
							<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
								<CardTitle className="text-sm font-medium text-zinc-500">
									Total Revenue
								</CardTitle>
								<DollarSign className="h-4 w-4 text-zinc-500" />
							</CardHeader>
							<CardContent>
								<div className="text-2xl font-bold text-zinc-900">
									$45,231.89
								</div>
								<p className="text-xs text-zinc-500">
									+20.1% from last month
								</p>
							</CardContent>
						</Card>
						<Card className="border border-zinc-200">
							<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
								<CardTitle className="text-sm font-medium text-zinc-500">
									Expenses
								</CardTitle>
								<Receipt className="h-4 w-4 text-zinc-500" />
							</CardHeader>
							<CardContent>
								<div className="text-2xl font-bold text-zinc-900">
									$12,234.59
								</div>
								<p className="text-xs text-zinc-500">
									+4% from last month
								</p>
							</CardContent>
						</Card>
						<Card className="border border-zinc-200">
							<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
								<CardTitle className="text-sm font-medium text-zinc-500">
									Outstanding Invoices
								</CardTitle>
								<Users className="h-4 w-4 text-zinc-500" />
							</CardHeader>
							<CardContent>
								<div className="text-2xl font-bold text-zinc-900">
									$8,234.34
								</div>
								<p className="text-xs text-zinc-500">
									12 invoices pending
								</p>
							</CardContent>
						</Card>
						<Card className="border border-zinc-200">
							<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
								<CardTitle className="text-sm font-medium text-zinc-500">
									Net Profit
								</CardTitle>
								<DollarSign className="h-4 w-4 text-zinc-500" />
							</CardHeader>
							<CardContent>
								<div className="text-2xl font-bold text-zinc-900">
									$32,997.30
								</div>
								<p className="text-xs text-zinc-500">
									+10.5% from last month
								</p>
							</CardContent>
						</Card>
					</div>
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
						<Card className="col-span-4 border border-zinc-200">
							<CardHeader>
								<CardTitle className="text-lg text-zinc-900">
									Revenue vs Expenses
								</CardTitle>
							</CardHeader>
							<CardContent className="pl-2">
								<ResponsiveContainer width="100%" height={350}>
									<BarChart data={data}>
										<XAxis
											dataKey="month"
											stroke="#71717a"
											fontSize={12}
											tickLine={false}
											axisLine={false}
										/>
										<YAxis
											stroke="#71717a"
											fontSize={12}
											tickLine={false}
											axisLine={false}
											tickFormatter={(value) =>
												`$${value}`
											}
										/>
										<Bar
											dataKey="revenue"
											fill="#18181b"
											radius={[4, 4, 0, 0]}
										/>
										<Bar
											dataKey="expenses"
											fill="#71717a"
											radius={[4, 4, 0, 0]}
										/>
									</BarChart>
								</ResponsiveContainer>
							</CardContent>
						</Card>
						<Card className="col-span-3 border border-zinc-200">
							<CardHeader className="flex flex-col">
								<CardTitle className="text-lg text-zinc-900">
									Recent Transactions
								</CardTitle>
								<CardDescription className="text-zinc-500">
									Latest financial activities
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="space-y-8">
									{transactions.map((transaction) => (
										<div
											key={transaction.id}
											className="flex items-center"
										>
											<div
												className={`h-8 w-8 rounded-full flex items-center justify-center ${
													transaction.amount > 0
														? "bg-zinc-900"
														: "bg-zinc-700"
												}`}
											>
												{transaction.amount > 0 ? (
													<ArrowUpIcon className="h-4 w-4 text-white" />
												) : (
													<ArrowDownIcon className="h-4 w-4 text-white" />
												)}
											</div>
											<div className="ml-4 space-y-1">
												<p className="text-sm font-medium leading-none text-zinc-900">
													{transaction.description}
												</p>
												<p className="text-sm text-zinc-500">
													{transaction.date}
												</p>
											</div>
											<div
												className={`ml-auto font-medium ${
													transaction.amount > 0
														? "text-zinc-900"
														: "text-zinc-700"
												}`}
											>
												{transaction.amount > 0
													? "+"
													: ""}
												{transaction.amount.toLocaleString(
													"en-US",
													{
														style: "currency",
														currency: "USD"
													}
												)}
											</div>
										</div>
									))}
								</div>
							</CardContent>
							<CardFooter>
								<Link
									className="flex items-center text-sm text-zinc-500 hover:text-zinc-900"
									href="#"
								>
									View all transactions
									<ArrowRightIcon className="ml-1 h-4 w-4" />
								</Link>
							</CardFooter>
						</Card>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
