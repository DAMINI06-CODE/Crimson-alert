"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, MapPin, AlertCircle, CheckCircle, ShieldQuestion, ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { getRiskAssessment } from "./actions";
import type { RiskAssessmentOutput } from "@/ai/flows/risk-assessment";
import { Badge } from "@/components/ui/badge";

type Status = "idle" | "loading" | "error" | "success" | "locating";

export default function RiskAssessmentPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(
    null
  );
  const [locationError, setLocationError] = useState<string | null>(null);
  const [assessment, setAssessment] = useState<RiskAssessmentOutput | null>(
    null
  );

  useEffect(() => {
    handleLocateMe();
  }, []);

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      setStatus("locating");
      setLocationError(null);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
          setStatus("idle");
        },
        (error) => {
          setLocationError(`Geolocation error: ${error.message}`);
          setStatus("error");
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
      setStatus("error");
    }
  };

  const handleAssessRisk = async () => {
    if (!location) {
      handleLocateMe();
      return;
    }

    setStatus("loading");
    setAssessment(null);
    const result = await getRiskAssessment({
      location: `${location.lat},${location.lon}`,
    });

    if (result.success) {
      setAssessment(result.data);
      setStatus("success");
    } else {
      setLocationError(result.error);
      setStatus("error");
    }
  };

  const getRiskIcon = (riskLevel?: string) => {
    switch (riskLevel?.toLowerCase()) {
      case "low":
        return <ShieldCheck className="w-16 h-16 text-green-500" />;
      case "medium":
        return <ShieldAlert className="w-16 h-16 text-yellow-500" />;
      case "high":
        return <ShieldX className="w-16 h-16 text-red-500" />;
      default:
        return <ShieldQuestion className="w-16 h-16 text-muted-foreground" />;
    }
  };

  const getRiskBadgeVariant = (riskLevel?: string) => {
      switch(riskLevel?.toLowerCase()) {
          case 'high': return 'destructive';
          case 'medium': return 'secondary';
          case 'low': return 'default';
          default: return 'outline';
      }
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Risk Assessment</h1>
        <p className="text-muted-foreground">
          Use our generative AI to analyze the safety of your current location.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Location</CardTitle>
          <CardDescription>
            We need your location to perform the risk assessment.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 p-4 border rounded-lg">
            <MapPin className="w-6 h-6 text-primary" />
            <div>
              <p className="font-semibold">Current Coordinates</p>
              {location ? (
                <p className="text-sm text-muted-foreground">
                  Latitude: {location.lat.toFixed(4)}, Longitude:{" "}
                  {location.lon.toFixed(4)}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {status === "locating" ? "Acquiring coordinates..." : "Location not available."}
                </p>
              )}
            </div>
            <Button onClick={handleLocateMe} variant="outline" className="ml-auto">
              {status === "locating" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Update
            </Button>
          </div>
          {locationError && !location && (
            <div className="flex items-center gap-2 text-destructive text-sm">
                <AlertCircle className="h-4 w-4" />
                <p>{locationError}</p>
            </div>
          )}
          <Button onClick={handleAssessRisk} disabled={status === "loading" || status === "locating"} className="w-full">
            {status === "loading" ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Assess Risk
          </Button>
        </CardContent>
      </Card>

      {status === 'loading' && (
        <div className="text-center p-8 space-y-2">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="font-semibold">Analyzing your location...</p>
          <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {status === 'error' && locationError && (
        <Card className="border-destructive">
            <CardHeader className="flex flex-row items-center gap-4">
                <AlertCircle className="w-8 h-8 text-destructive"/>
                <div>
                    <CardTitle className="text-destructive">Assessment Failed</CardTitle>
                    <CardDescription className="text-destructive/80">{locationError}</CardDescription>
                </div>
            </CardHeader>
        </Card>
      )}

      {status === "success" && assessment && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Assessment Result</CardTitle>
                <CardDescription>
                  Based on AI analysis of your location.
                </CardDescription>
              </div>
               <Badge variant={getRiskBadgeVariant(assessment.riskLevel)} className="text-lg px-4 py-1 capitalize">
                  {assessment.riskLevel} Risk
                </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="flex justify-center my-4">{getRiskIcon(assessment.riskLevel)}</div>
            <p className="text-foreground/90 whitespace-pre-wrap">{assessment.details}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
