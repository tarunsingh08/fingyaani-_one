"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Loader2, Mail } from "lucide-react";

import { captureEmailAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const initialState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" aria-disabled={pending} disabled={pending} className="w-full sm:w-auto bg-primary hover:bg-primary/90">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Subscribing...
        </>
      ) : (
        <>
          Get Notified
          <ArrowRight className="ml-2 h-5 w-5" />
        </>
      )}
    </Button>
  );
}

export function CtaSection() {
  const [state, formAction] = useFormState(captureEmailAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });


  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success!" : "Oops!",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
      if (state.success) {
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" ref={ref} className={cn("w-full py-12 md:py-24 lg:py-32",
      "transition-all duration-700 ease-out",
      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    )}>
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Be the First to Know</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            New IPOs, funds, and financial products are on the horizon. Sign up to get exclusive early-bird notifications and never miss a launch.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
          <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="pl-10 h-12 text-base"
              />
            </div>
            <SubmitButton />
          </form>
          {!state.success && state.message && (
            <p className="text-sm text-destructive">{state.message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
