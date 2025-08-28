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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Calendar, FileText, Camera } from "lucide-react";
import { useEffect } from "react";

const reportFormSchema = z.object({
  location: z.string().min(1, "Location is required."),
  datetime: z.string().min(1, "Date and time are required."),
  description: z.string().min(10, "Please provide a detailed description of at least 10 characters."),
  media: z.any().optional(),
});

export default function ReportPage() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof reportFormSchema>>({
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
            // Using a reverse geocoding API is out of scope, so we'll just use coordinates.
            const { latitude, longitude } = position.coords;
            form.setValue('location', `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
        }, () => {
            // Handle error or permission denial
            form.setValue('location', 'Permission denied. Please enter manually.');
        });
    }

  }, [form]);


  function onSubmit(values: z.infer<typeof reportFormSchema>) {
    console.log(values);
    toast({
      title: "Report Submitted Successfully",
      description: "Thank you for your submission. The relevant authorities have been notified.",
    });
    form.reset();
    // Reset datetime to current time after submission
     const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    form.setValue('datetime', now.toISOString().slice(0, 16));
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
          <h1 className="text-3xl font-bold tracking-tight">Report an Incident</h1>
          <p className="text-muted-foreground">
            Your report can help keep the community safe. Please be as detailed as possible.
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
              <Button type="submit" className="w-full">Submit Report</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
