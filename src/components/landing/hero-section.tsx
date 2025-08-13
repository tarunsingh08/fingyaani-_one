"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="hero" ref={ref} className="w-full py-20 md:py-32 lg:py-40 xl:py-48">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className={cn("space-y-4", 
              "transition-all duration-700 ease-out", 
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}>
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <Zap className="mr-2 inline-block h-4 w-4" />
                Launching Soon
              </div>
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-foreground/80">
                The Future of Financial Products is Here
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Welcome to Fingyaan Launchpad. Discover, track, and get early access to the most innovative financial products before anyone else.
              </p>
            </div>
            <div className={cn("flex flex-col gap-2 min-[400px]:flex-row", 
              "transition-all duration-700 ease-out delay-200", 
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="#products">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contact">
                  Get Notified
                </Link>
              </Button>
            </div>
          </div>
          <div className={cn("hidden lg:block",
              "transition-all duration-700 ease-out delay-300", 
              inView ? "opacity-100 scale-100" : "opacity-0 scale-90"
          )}>
            <div className="relative w-full h-full">
                <div className="absolute -top-10 -left-10 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute -top-10 -right-10 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-16 left-20 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                <div className="relative flex items-center justify-center w-full h-full">
                    <div className="p-8 bg-card/80 backdrop-blur-lg rounded-3xl shadow-2xl border">
                        <img
                            src="https://placehold.co/600x400.png"
                            width="600"
                            height="400"
                            alt="Hero"
                            data-ai-hint="financial technology abstract"
                            className="rounded-2xl"
                        />
                    </div>
                </div>
            </div>
            <style jsx>{`
              .animate-blob {
                animation: blob 7s infinite;
              }
              .animation-delay-2000 {
                animation-delay: 2s;
              }
              .animation-delay-4000 {
                animation-delay: 4s;
              }
              @keyframes blob {
                0% {
                  transform: translate(0px, 0px) scale(1);
                }
                33% {
                  transform: translate(30px, -50px) scale(1.1);
                }
                66% {
                  transform: translate(-20px, 20px) scale(0.9);
                }
                100% {
                  transform: translate(0px, 0px) scale(1);
                }
              }
            `}</style>
          </div>
        </div>
      </div>
    </section>
  );
}
