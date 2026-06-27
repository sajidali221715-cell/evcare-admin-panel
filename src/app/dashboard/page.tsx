import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserSquare2, Building2, Package, Clock, IndianRupee, Wrench } from "lucide-react";
import { RevenueChart, ServiceChart } from "@/components/dashboard/overview-charts";
import { RecentActivity } from "@/components/dashboard/recent-activity";

const metrics = [
  {
    title: "Total Employees",
    value: "142",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Total Vendors",
    value: "38",
    icon: UserSquare2,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    title: "Service Centres",
    value: "12",
    icon: Building2,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
  {
    title: "Inventory Items",
    value: "1,204",
    icon: Package,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    title: "Pending Requests",
    value: "18",
    icon: Clock,
    color: "text-red-600",
    bg: "bg-red-100",
  },
  {
    title: "Monthly Revenue",
    value: "₹2.4M",
    icon: IndianRupee,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    title: "Today's Services",
    value: "45",
    icon: Wrench,
    color: "text-cyan-600",
    bg: "bg-cyan-100",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground mt-2">
          Enterprise overview of your EV service operations.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title} className="shadow-sm border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <div className={`p-2 rounded-full ${metric.bg}`}>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <RevenueChart />
        <ServiceChart />
      </div>
      <div className="grid gap-6 md:grid-cols-1">
        <RecentActivity />
      </div>
    </div>
  );
}
