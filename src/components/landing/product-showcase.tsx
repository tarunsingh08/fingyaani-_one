"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, BarChart, PiggyBank, Rocket } from "lucide-react";
import Link from 'next/link';
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

const products = [
  {
    icon: Rocket,
    title: "IPO Early Access",
    description: "Get exclusive access to promising Initial Public Offerings before they hit the market.",
    link: "#",
  },
  {
    icon: BarChart,
    title: "Aggressive Growth Fund",
    description: "A high-risk, high-return mutual fund focusing on emerging tech and global markets.",
    link: "#",
  },
  {
    icon: PiggyBank,
    title: "FutureSecure Pension Plan",
    description: "A stable, long-term investment plan designed for a secure and comfortable retirement.",
    link: "#",
  },
  {
    icon: ArrowUpRight,
    title: "And Many More...",
    description: "We are constantly innovating. Stay tuned for more groundbreaking financial products.",
    link: "#timeline",
  },
];

export function ProductShowcase() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="products" ref={ref} className={cn("w-full py-12 md:py-24 lg:py-32 bg-secondary",
      "transition-all duration-700 ease-out",
      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    )}>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Our Offerings</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Innovative Financial Products</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're building a suite of next-generation financial products designed for security, growth, and accessibility. Explore what's on the horizon.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card key={index} className="flex flex-col h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <CardHeader>
                  <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{product.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <CardDescription className="flex-grow">{product.description}</CardDescription>
                  <Button variant="link" asChild className="p-0 mt-4 self-start">
                    <Link href={product.link}>
                      Learn More <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
