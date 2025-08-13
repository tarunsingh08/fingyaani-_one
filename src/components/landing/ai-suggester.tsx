
"use client";

import { useFormState } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

import { getProductSuggestionAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Lightbulb, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const suggestionSchema = z.object({
  goal: z.string({ required_error: "Please select a financial goal." }).min(1, "Please select a financial goal."),
  investments: z.string().optional(),
});

type SuggestionFormValues = z.infer<typeof suggestionSchema>;

const initialState = {
  suggestion: null,
  errors: null,
};

export function AiSuggester() {
  const [formState, formAction] = useFormState(getProductSuggestionAction, initialState);
  const [isPending, setIsPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const form = useForm<SuggestionFormValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: {
      goal: "",
      investments: "",
    },
  });

  const handleFormSubmit = async (data: SuggestionFormValues) => {
    setIsPending(true);
    const formData = new FormData(formRef.current!);
    // Manually setting form values for server action
    formData.set("goal", data.goal);
    formData.set("investments", data.investments || "");
    await formAction(formData);
    setIsPending(false);
  };
  
  useEffect(() => {
    if (formState.errors?._form) {
      toast({
        title: "Error",
        description: formState.errors._form[0],
        variant: "destructive",
      });
    }
  }, [formState]);
  
  return (
    <section id="suggestions" ref={ref} className={cn("w-full py-12 md:py-24 lg:py-32 bg-secondary",
      "transition-all duration-700 ease-out",
      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    )}>
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">AI-Powered Guidance</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Find Your Perfect Financial Product</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Not sure where to start? Let our smart suggestion tool analyze your financial goals and point you to the best-fit product from our upcoming launches.
            </p>
          </div>
          <div className="flex flex-col items-start space-y-4">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Product Suggestion Tool</CardTitle>
                <CardDescription>Tell us about your goals, and we'll suggest a product.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    ref={formRef}
                    onSubmit={form.handleSubmit(handleFormSubmit)}
                    className="space-y-6"
                  >
                    <FormField
                      control={form.control}
                      name="goal"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>What is your primary financial goal?</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a goal" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Long-term growth">Long-term growth</SelectItem>
                              <SelectItem value="Retirement planning">Retirement planning</SelectItem>
                              <SelectItem value="Wealth preservation & safety">Wealth preservation & safety</SelectItem>
                              <SelectItem value="High-return opportunities">High-return opportunities</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="investments"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>What are your current investments? (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g., stocks, real estate, crypto..."
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isPending} className="w-full bg-accent hover:bg-accent/90">
                      {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
                      Get Suggestion
                    </Button>
                  </form>
                </Form>
                
                {formState.suggestion && !isPending && (
                  <Card className="mt-6 bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-primary flex items-center gap-2">
                        <Lightbulb/>
                        Our Recommendation
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <h3 className="text-lg font-semibold">{formState.suggestion.productName}</h3>
                      <p className="text-muted-foreground">{formState.suggestion.reason}</p>
                    </CardContent>
                  </Card>
                )}

              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
