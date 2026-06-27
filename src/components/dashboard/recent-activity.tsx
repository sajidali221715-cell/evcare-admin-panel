"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const activities = [
  {
    id: 1,
    title: "New Employee Added",
    description: "Rahul Sharma was added to Delhi Service Centre.",
    time: "2 hours ago",
    initials: "RS",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    title: "Inventory Update",
    description: "50 Brake Pads added to Mumbai Central stock.",
    time: "4 hours ago",
    initials: "IU",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 3,
    title: "New Vendor Onboarded",
    description: "EcoParts India Ltd is now an active vendor.",
    time: "Yesterday",
    initials: "EP",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 4,
    title: "Service Centre Created",
    description: "New centre inaugurated in Pune East.",
    time: "2 days ago",
    initials: "SC",
    color: "bg-orange-100 text-orange-700",
  },
];

export function RecentActivity() {
  return (
    <Card className="w-full shadow-sm">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates across your operations.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center">
              <Avatar className="h-9 w-9 flex items-center justify-center space-y-0 border">
                <AvatarFallback className={`text-xs font-semibold ${activity.color}`}>
                  {activity.initials}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{activity.title}</p>
                <p className="text-sm text-muted-foreground">
                  {activity.description}
                </p>
              </div>
              <div className="ml-auto font-medium text-xs text-muted-foreground">
                {activity.time}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
