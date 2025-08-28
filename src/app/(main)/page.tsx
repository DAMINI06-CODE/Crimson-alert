import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertTriangle,
  FilePenLine,
  LocateFixed,
  Phone,
  Shield,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Report an Incident",
    description: "Submit a detailed report of a crime or suspicious activity.",
    icon: FilePenLine,
    href: "/report",
    cta: "File a Report",
  },
  {
    title: "Real-time Alerts",
    description: "Stay informed about ongoing incidents in your area.",
    icon: AlertTriangle,
    href: "/alerts",
    cta: "View Alerts",
  },
  {
    title: "AI Risk Assessment",
    description: "Analyze the safety level of your current location.",
    icon: LocateFixed,
    href: "/risk-assessment",
    cta: "Assess Risk",
  },
  {
    title: "Safety Tips",
    description: "Learn how to protect yourself and your community.",
    icon: Shield,
    href: "/safety-tips",
    cta: "Get Tips",
  },
  {
    title: "Emergency Contacts",
    description: "Quickly access and manage your emergency contacts.",
    icon: Phone,
    href: "/emergency-contacts",
    cta: "See Contacts",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to Crimson Alert. Your safety is our priority.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild variant="outline" className="w-full">
                <Link href={feature.href}>
                  {feature.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
