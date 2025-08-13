"use client";

import { cn } from "@/lib/utils";
import { Building, CheckCircle2, Clock, Rocket } from "lucide-react";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

const timelineEvents = [
  {
    date: "Q1 2023",
    title: "Company Founded",
    description: "Fingyaan was established with a mission to democratize access to premium financial products.",
    status: "completed",
    icon: Building,
  },
  {
    date: "Q3 2023",
    title: "Launch of 'SafeHaven Bonds'",
    description: "Our first product, a secure government bond fund, was successfully launched to the public.",
    status: "completed",
    icon: CheckCircle2,
  },
  {
    date: "Q2 2024",
    title: "Launch of 'IPO Early Access'",
    description: "Get exclusive access to promising Initial Public Offerings before they hit the market.",
    status: "present",
    icon: Rocket,
  },
  {
    date: "Q4 2024",
    title: "Upcoming: 'Aggressive Growth Fund'",
    description: "A high-risk, high-return mutual fund focusing on emerging tech and global markets.",
    status: "future",
    icon: Clock,
  },
  {
    date: "Q2 2025",
    title: "Upcoming: 'FutureSecure Pension Plan'",
    description: "A stable, long-term investment plan designed for a secure retirement.",
    status: "future",
    icon: Clock,
  },
];

function TimelineItem({ event, index }: { event: (typeof timelineEvents)[0], index: number }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });
  const Icon = event.icon;

  return (
    <div
      ref={ref}
      className={cn(
        "relative pl-8",
        "transition-all duration-500 ease-out",
        inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5",
      )}
      style={{transitionDelay: `${index * 150}ms`}}
    >
        <div className="absolute left-0 top-1.5 w-4 h-4 bg-background rounded-full border-2 flex items-center justify-center">
            <Icon className={cn("w-5 h-5", {
            "text-green-500": event.status === "completed",
            "text-primary animate-pulse": event.status === "present",
            "text-muted-foreground": event.status === "future",
            })} />
        </div>
      <p className="text-sm font-semibold text-primary">{event.date}</p>
      <h3 className="mt-1 text-lg font-bold">{event.title}</h3>
      <p className="mt-1 text-muted-foreground">{event.description}</p>
    </div>
  );
}


export function InteractiveTimeline() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="timeline" ref={ref} className={cn("w-full py-12 md:py-24 lg:py-32 bg-secondary overflow-hidden",
      "transition-all duration-700 ease-out",
      inView ? "opacity-100" : "opacity-0"
    )}>
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16 items-center">
            <div className={cn("relative flex items-center justify-center", 
              "transition-all duration-1000 ease-out",
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            )}>
                <Image
                    src="https://placehold.co/400x600.png"
                    alt="Our Journey"
                    width={400}
                    height={600}
                    data-ai-hint="journey path"
                    className="rounded-xl shadow-2xl object-cover w-full h-auto"
                />
            </div>
          
            <div className="flex flex-col justify-center">
                <div className="space-y-4 mb-8">
                    <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Our Journey</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Roadmap to Innovation</h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Follow our journey as we roll out groundbreaking financial products. Here's a look at our milestones, past, present, and future.
                    </p>
                </div>
                <div className="relative">
                    <div className="absolute left-[7px] w-0.5 h-full bg-border" aria-hidden="true" />
                    <div className="space-y-8">
                        {timelineEvents.map((event, index) => (
                            <TimelineItem key={index} event={event} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
