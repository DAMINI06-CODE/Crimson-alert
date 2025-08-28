"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { AlertTriangle, Info, TrafficCone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Alert = {
  id: number;
  type: "Crime" | "Traffic" | "Community";
  title: string;
  description: string;
  timestamp: Date;
  severity: "High" | "Medium" | "Low";
};

const initialAlerts: Alert[] = [
  {
    id: 1,
    type: "Crime",
    title: "Burglary Reported",
    description: "A burglary was reported at Maple Ave. Police are on the scene.",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    severity: "High",
  },
  {
    id: 2,
    type: "Traffic",
    title: "Road Closure",
    description: "Main St. is closed between 2nd and 3rd due to an accident.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    severity: "Medium",
  },
];

const newAlertsPool = [
    { type: "Community", title: "Missing Pet", description: "A golden retriever named Buddy was lost near Central Park.", severity: "Low" },
    { type: "Crime", title: "Vandalism Spotted", description: "Graffiti reported on the library wall.", severity: "Medium" },
    { type: "Traffic", title: "Heavy Congestion", description: "Expect delays on the I-5 freeway due to rush hour traffic.", severity: "Medium" },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000); // Update time every minute
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomAlert = newAlertsPool[Math.floor(Math.random() * newAlertsPool.length)];
      const newAlert: Alert = {
        ...randomAlert,
        id: Date.now(),
        timestamp: new Date(),
      } as Alert;
      setAlerts((prevAlerts) => [newAlert, ...prevAlerts]);
    }, 8000); // Add a new alert every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: Alert["type"]) => {
    switch (type) {
      case "Crime":
        return <AlertTriangle className="w-6 h-6 text-destructive" />;
      case "Traffic":
        return <TrafficCone className="w-6 h-6 text-yellow-500" />;
      case "Community":
        return <Info className="w-6 h-6 text-blue-500" />;
      default:
        return <Info className="w-6 h-6" />;
    }
  };

  const getBadgeVariant = (severity: Alert['severity']) => {
      switch(severity) {
          case 'High': return 'destructive';
          case 'Medium': return 'secondary';
          case 'Low': return 'default';
          default: return 'outline';
      }
  }

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((time.getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return "just now";
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Real-time Alerts</h1>
        <p className="text-muted-foreground">
          Live feed of incidents and community updates.
        </p>
      </div>
      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card key={alert.id} className="transition-all hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  {getIcon(alert.type)}
                  <div>
                    <CardTitle>{alert.title}</CardTitle>
                    <CardDescription>{formatTimeAgo(alert.timestamp)}</CardDescription>
                  </div>
                </div>
                <Badge variant={getBadgeVariant(alert.severity)}>{alert.severity}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80">{alert.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
