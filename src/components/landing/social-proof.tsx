"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Fingyaan's upcoming products are exactly what the market needs. Their IPO Access is a game-changer for retail investors like me.",
    name: "Sarah L.",
    title: "Early Adopter",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman portrait",
  },
  {
    quote: "The transparency and vision of the Fingyaan team are impressive. I'm eagerly waiting for the launch of their pension plan.",
    name: "Michael B.",
    title: "Financial Analyst",
    avatar: "https://placehold.co/100x100.png",
    hint: "man professional",
  },
  {
    quote: "Finally, a company that understands the financial needs of the next generation. The UI/UX mockups look incredible!",
    name: "Jessica P.",
    title: "Tech Entrepreneur",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman tech",
  },
  {
    quote: "I've been following their roadmap, and the Aggressive Growth Fund has my full attention. The potential is enormous.",
    name: "David C.",
    title: "Venture Capitalist",
    avatar: "https://placehold.co/100x100.png",
    hint: "man suit",
  },
];

export function SocialProof() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="testimonials" ref={ref} className={cn("w-full py-12 md:py-24 lg:py-32",
      "transition-all duration-700 ease-out",
      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    )}>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Trusted by Innovators & Investors</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              See what financial experts and early adopters are saying about Fingyaan's vision and upcoming product lineup.
            </p>
          </div>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-4">
                    <Card className="h-full">
                      <CardContent className="flex flex-col items-start justify-between p-6 h-full">
                        <div>
                          <div className="flex gap-0.5 mb-4">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                          </div>
                          <blockquote className="text-lg font-semibold leading-snug">
                            “{testimonial.quote}”
                          </blockquote>
                        </div>
                        <div className="mt-6 flex items-center gap-4">
                          <Image
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            width={56}
                            height={56}
                            data-ai-hint={testimonial.hint}
                            className="rounded-full"
                          />
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
