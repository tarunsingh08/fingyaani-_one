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
    image: "https://placehold.co/600x400.png",
    hint: "startup office",
  },
  {
    date: "Q3 2023",
    title: "Launch of 'SafeHaven Bonds'",
    description: "Our first product, a secure government bond fund, was successfully launched to the public.",
    status: "completed",
    icon: CheckCircle2,
    image: "https://placehold.co/600x400.png",
    hint: "secure vault",
  },
  {
    date: "Q2 2024",
    title: "Launch of 'IPO Early Access'",
    description: "Get exclusive access to promising Initial Public Offerings before they hit the market.",
    status: "present",
    icon: Rocket,
    image: "https://placehold.co/600x400.png",
    hint: "rocket launch",
  },
  {
    date: "Q4 2024",
    title: "Upcoming: 'Aggressive Growth Fund'",
    description: "A high-risk, high-return mutual fund focusing on emerging tech and global markets.",
    status: "future",
    icon: Clock,
    image: "https://placehold.co/600x400.png",
    hint: "stock chart",
  },
  {
    date: "Q2 2025",
    title: "Upcoming: 'FutureSecure Pension Plan'",
    description: "A stable, long-term investment plan designed for a secure retirement.",
    status: "future",
    icon: Clock,
    image: "https://placehold.co/600x400.png",
    hint: "happy retirement",
  },
];

function TimelineItem({ event, isEven }: { event: (typeof timelineEvents)[0], isEven: boolean }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const Icon = event.icon;

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex items-center group",
        "transition-all duration-700 ease-out",
        isEven ? "justify-start" : "justify-end",
        inView ? "opacity-100 translate-y-0" : `opacity-0 ${isEven ? "-translate-x-10" : "translate-x-10"}`
      )}
    >
      <div
        className={cn(
          "w-full md:w-5/12 p-6 rounded-lg shadow-lg bg-card border transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:scale-105",
          isEven ? "md:mr-auto" : "md:ml-auto"
        )}
      >
        <Image
          src={event.image}
          alt={event.title}
          width={600}
          height={400}
          data-ai-hint={event.hint}
          className="rounded-md mb-4 object-cover"
        />
        <p className="text-sm font-semibold text-primary">{event.date}</p>
        <h3 className="mt-1 text-xl font-bold">{event.title}</h3>
        <p className="mt-2 text-muted-foreground">{event.description}</p>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-background rounded-full border-2 flex items-center justify-center">
        <Icon className={cn("w-5 h-5", {
          "text-green-500": event.status === "completed",
          "text-primary animate-pulse": event.status === "present",
          "text-muted-foreground": event.status === "future",
        })} />
      </div>
    </div>
  );
}


export function InteractiveTimeline() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="timeline" ref={ref} className={cn("w-full py-12 md:py-24 lg:py-32 bg-secondary",
      "transition-all duration-700 ease-out",
      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    )}>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Our Journey</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Roadmap to Innovation</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Follow our journey as we roll out groundbreaking financial products. Here's a look at our milestones, past, present, and future.
            </p>
          </div>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true" />
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <TimelineItem key={index} event={event} isEven={index % 2 === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
