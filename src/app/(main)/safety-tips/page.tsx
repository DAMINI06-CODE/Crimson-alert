import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lightbulb, Home, Car, User, Smartphone, Globe } from "lucide-react";

const safetyTips = [
  {
    icon: User,
    category: "Personal Safety",
    tips: [
      "Be aware of your surroundings, especially at night or in unfamiliar places.",
      "Trust your instincts. If a situation feels unsafe, leave immediately.",
      "Avoid displaying expensive items like jewelry or electronics in public.",
      "Walk confidently and at a steady pace. Make eye contact with people you pass.",
    ],
  },
  {
    icon: Home,
    category: "Home Safety",
    tips: [
      "Always lock your doors and windows, even when you're at home.",
      "Install a security system or at least visible deterrents like security stickers.",
      "Don't leave a spare key in an obvious place like under the doormat.",
      "Keep your property well-lit, especially entrances and walkways.",
    ],
  },
  {
    icon: Smartphone,
    category: "Cyber Safety",
    tips: [
      "Use strong, unique passwords for all your online accounts.",
      "Be cautious about sharing personal information online.",
      "Beware of phishing scams. Don't click on suspicious links or attachments.",
      "Keep your software and apps updated to protect against vulnerabilities.",
    ],
  },
  {
    icon: Car,
    category: "Vehicle Safety",
    tips: [
      "Always lock your car and take your keys with you.",
      "Never leave valuables in plain sight inside your vehicle.",
      "Park in well-lit areas whenever possible.",
      "Be cautious in parking lots and garages. Have your keys ready.",
    ],
  },
  {
    icon: Globe,
    category: "Travel Safety",
    tips: [
        "Research your destination's safety and local customs before you go.",
        "Share your itinerary with a trusted friend or family member.",
        "Keep copies of important documents like your passport separate from the originals.",
        "Avoid carrying large amounts of cash. Use credit cards or ATMs.",
    ]
  }
];

export default function SafetyTipsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Safety Tips</h1>
        <p className="text-muted-foreground">
          Empower yourself with knowledge to stay safe.
        </p>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Safety Guidelines</CardTitle>
            <CardDescription>Browse through categories to find relevant safety advice.</CardDescription>
        </CardHeader>
        <CardContent>
             <Accordion type="single" collapsible className="w-full">
                {safetyTips.map((category, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-lg font-semibold">
                        <div className="flex items-center gap-3">
                            <category.icon className="w-5 h-5 text-primary" />
                            {category.category}
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="list-disc pl-8 space-y-2 text-foreground/80">
                            {category.tips.map((tip, tipIndex) => (
                                <li key={tipIndex}>{tip}</li>
                            ))}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
