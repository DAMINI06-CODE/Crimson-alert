"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";

type Incident = {
  id: string;
  location: string;
  datetime: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved";
};

const initialIncidents: Incident[] = [
  {
    id: "INC-001",
    location: "Corner of Main St & 1st Ave",
    datetime: "2023-10-27T10:00:00",
    description: "Suspicious person reported looking into cars. Wearing a red hoodie.",
    status: "Pending",
  },
  {
    id: "INC-002",
    location: "City Park, near the fountain",
    datetime: "2023-10-27T09:30:00",
    description: "Graffiti on the main statue. A group of teenagers were seen in the area.",
    status: "In Progress",
  },
  {
    id: "INC-003",
    location: "123 Oak St, Apartment 4B",
    datetime: "2023-10-26T22:15:00",
    description: "Loud noise complaint, possible party.",
    status: "Resolved",
  },
  {
    id: "INC-004",
    location: "Lat: 34.0522, Lon: -118.2437",
    datetime: "2023-10-26T18:45:00",
    description: "A lost dog, golden retriever with a blue collar, has been found.",
    status: "Resolved",
  },
    {
    id: "INC-005",
    location: "Westwood Mall Parking Lot",
    datetime: "2023-10-25T15:00:00",
    description: "Minor car accident, no injuries reported. Ford Focus and a Honda Civic.",
    status: "Resolved",
  },
];

export default function AdminPage() {
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);

  const getStatusVariant = (status: Incident["status"]) => {
    switch (status) {
      case "Pending":
        return "secondary";
      case "In Progress":
        return "outline";
      case "Resolved":
        return "default";
    }
  };

  const handleStatusChange = (incidentId: string, newStatus: Incident['status']) => {
    setIncidents(incidents.map(inc => 
      inc.id === incidentId ? { ...inc, status: newStatus } : inc
    ));
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
        <p className="text-muted-foreground">
          Manage and review all reported incidents.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Incident Reports</CardTitle>
          <CardDescription>A log of all submitted cases from users.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Case ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-medium">{incident.id}</TableCell>
                  <TableCell>{incident.location}</TableCell>
                  <TableCell>
                    {new Date(incident.datetime).toLocaleString()}
                  </TableCell>
                  <TableCell className="max-w-xs truncate">
                    {incident.description}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(incident.status)}>
                      {incident.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleStatusChange(incident.id, 'Pending')}>Set as Pending</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(incident.id, 'In Progress')}>Set as In Progress</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleStatusChange(incident.id, 'Resolved')}>Set as Resolved</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
