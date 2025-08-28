
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FolderKanban, AlertTriangle, ShieldCheck, Activity } from "lucide-react";
import { getCases } from "./actions";


export default async function CasesPage() {
  const cases = await getCases();

  const getSeverityIcon = (severity?: string) => {
    switch (severity?.toLowerCase()) {
      case "high":
        return <AlertTriangle className="w-5 h-5 text-destructive" />;
      case "medium":
        return <Activity className="w-5 h-5 text-yellow-500" />;
      case "low":
      default:
        return <ShieldCheck className="w-5 h-5 text-green-500" />;
    }
  };

  const getSeverityBadgeVariant = (severity?: string) => {
    switch (severity?.toLowerCase()) {
      case "high": return "destructive";
      case "medium": return "secondary";
      case "low": return "default";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Case Files</h1>
        <p className="text-muted-foreground">
          A log of all submitted incident reports from the database.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Incident Reports</CardTitle>
          <CardDescription>
            {cases.length > 0
              ? `Showing ${cases.length} total case(s).`
              : "No cases found."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Case ID</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cases.length > 0 ? (
                cases.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.id.substring(0, 7)}</TableCell>
                    <TableCell>{c.analysis?.category || "N/A"}</TableCell>
                    <TableCell>
                      <Badge variant={getSeverityBadgeVariant(c.analysis?.severity)}>
                        <div className="flex items-center gap-2">
                           {getSeverityIcon(c.analysis?.severity)}
                           <span>{c.analysis?.severity || "N/A"}</span>
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>{c.report.location}</TableCell>
                    <TableCell>{new Date(c.report.datetime).toLocaleString()}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No incident reports have been filed.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
