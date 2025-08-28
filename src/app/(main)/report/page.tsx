"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Calendar, FileText, Camera, Loader2, Bot, AlertTriangle, ShieldCheck, Activity } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { analyzeIncident } from "./actions";
import type { IncidentAnalysisOutput } from "@/ai/flows/incident-analysis";
import { Badge } from "@/components/ui/badge";

const reportFormSchema = z.object({
  location: z.string().min(1, "Location is required."),
  datetime: z.string().min(1, "Date and time are required."),
  description: z.string().min(10, "Please provide a detailed description of at least 10 characters."),
  media: z.any().optional(),
});

type ReportFormValues = z.infer<typeof reportFormSchema>;

export default function ReportPage() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [analysis, setAnalysis] = useState<IncidentAnalysisOutput | null>(null);

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: {
      location: "",
      datetime: "",
      description: "",
      media: undefined,
    },
  });

  useEffect(() => {
    // Set default datetime when component mounts
    const now = new Date();
    // Adjust for local timezone
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    form.setValue('datetime', now.toISOString().slice(0, 16));
    
    // Attempt to get user's location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const { latitude, longitude } = position.coords;
            form.setValue('location', `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
        }, () => {
            form.setValue('location', 'Permission denied. Please enter manually.');
        });
    }
  }, [form]);

  function onSubmit(values: ReportFormValues) {
    setAnalysis(null);
    startTransition(async () => {
        const result = await analyzeIncident({ description: values.description });
        if (result.success) {
            setAnalysis(result.data);
            toast({
              title: "Report Submitted & Analyzed",
              description: "Your report has been analyzed by our AI assistant.",
            });
        } else {
            toast({
                title: "Analysis Failed",
                description: result.error,
                variant: "destructive"
            });
        }
    });
  }

  const resetForm = () => {
    form.reset();
    setAnalysis(null);
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    form.setValue('datetime', now.toISOString().slice(0, 16));
  }
  
    const getSeverityIcon = (severity: string) => {
        switch (severity.toLowerCase()) {
            case 'high':
                return <AlertTriangle className="w-6 h-6 text-destructive" />;
            case 'medium':
                return <Activity className="w-6 h-6 text-yellow-500" />;
            case 'low':
            default:
                return <ShieldCheck className="w-6 h-6 text-green-500" />;
        }
    };
    
    const getSeverityBadgeVariant = (severity: string) => {
      switch(severity.toLowerCase()) {
          case 'high': return 'destructive';
          case 'medium': return 'secondary';
          case 'low': return 'default';
          default: return 'outline';
      }
  }


  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
          <h1 className="text-3xl font-bold tracking-tight">Report an Incident</h1>
          <p className="text-muted-foreground">
            Describe what happened. Our AI will analyze the report and provide immediate recommendations.
          </p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Incident Details</CardTitle>
          <CardDescription>All fields marked with * are required.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location *</FormLabel>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <FormControl>
                        <Input placeholder="e.g., Corner of Main St & 1st Ave" {...field} className="pl-10" />
                      </FormControl>
                    </div>
                    <FormDescription>
                      Provide a specific address, intersection, or landmark.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="datetime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date and Time *</FormLabel>
                     <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <FormControl>
                        <Input type="datetime-local" {...field} className="pl-10"/>
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description *</FormLabel>
                    <div className="relative">
                       <FileText className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                       <FormControl>
                        <Textarea
                          placeholder="Describe the incident, including people involved, actions, and any other relevant details."
                          {...field}
                          className="pl-10"
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="media"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Supporting Media</FormLabel>
                     <div className="relative">
                        <Camera className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl>
                           <Input type="file" accept="image/*,video/*" {...form.register("media")} className="pl-10 pt-2"/>
                        </FormControl>
                    </div>
                    <FormDescription>
                      Upload any photos or videos of the incident.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? 'Analyzing...' : 'Submit and Analyze Report'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && (
        <div className="text-center p-8 space-y-2">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="font-semibold">AI is analyzing your report...</p>
          <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {analysis && (
        <Card className="bg-primary/5">
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Bot className="w-7 h-7 text-primary"/>
                        <div>
                            <CardTitle>AI Incident Analysis</CardTitle>
                            <CardDescription>This is an automated analysis of your report.</CardDescription>
                        </div>
                    </div>
                    <Badge variant={getSeverityBadgeVariant(analysis.severity)} className="capitalize">{analysis.severity}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <Card className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                           {getSeverityIcon(analysis.severity)}
                           <h3 className="font-semibold">Severity Assessment</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{analysis.severityReasoning}</p>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                           <Activity className="w-6 h-6 text-primary" />
                           <h3 className="font-semibold">Incident Category</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">This incident has been categorized as <span className="font-semibold">{analysis.category}</span>.</p>
                    </Card>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Recommended Actions</h3>
                    <div className="text-sm text-foreground/80 whitespace-pre-wrap p-4 bg-background rounded-md border">
                        {analysis.recommendedActions}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button variant="outline" onClick={resetForm} className="w-full">
                    File Another Report
                </Button>
            </CardFooter>
        </Card>
      )}
    </div>
  );
}
