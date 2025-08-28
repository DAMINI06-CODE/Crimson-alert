"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Shield,
  Home,
  FilePenLine,
  Phone,
  LocateFixed,
  AlertTriangle,
  Siren,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/report", label: "Report Incident", icon: FilePenLine },
  { href: "/alerts", label: "Real-time Alerts", icon: AlertTriangle },
  { href: "/risk-assessment", label: "AI Risk Assessment", icon: LocateFixed },
  { href: "/safety-tips", label: "Safety Tips", icon: Shield },
  { href: "/emergency-contacts", label: "Emergency Contacts", icon: Phone },
  { href: "/admin", label: "Admin Panel", icon: LayoutDashboard },
];

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Siren className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Crimson Alert</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className="w-full"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-end md:justify-between p-2 md:p-4 bg-card/50 backdrop-blur-sm border-b sticky top-0 z-10 h-16">
          <div className="hidden md:block">
            <SidebarTrigger />
          </div>
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <Button>Get Help</Button>
        </header>
        <main className="p-4 md:p-6 bg-background/90 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
