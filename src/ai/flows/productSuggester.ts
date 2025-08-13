
'use server';
/**
 * @fileOverview A product suggestion AI agent.
 * 
 * - suggestProduct - A function that handles the product suggestion process.
 * - ProductSuggestionInput - The input type for the suggestProduct function.
 * - ProductSuggestionOutput - The return type for the suggestProduct function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// Product data
const products = [
  {
    name: 'FutureSecure Pension Plan',
    description: 'A stable, long-term investment plan designed for a secure retirement. Low risk, steady returns.',
    key: 'retirement',
  },
  {
    name: 'Aggressive Growth Mutual Fund',
    description: 'A high-risk, high-return mutual fund focusing on emerging tech and global markets. For experienced investors.',
    key: 'growth',
  },
  {
    name: 'IPO Early Access',
    description: 'Get exclusive access to promising Initial Public Offerings before they hit the market. High potential.',
    key: 'ipo',
  },
  {
    name: 'SafeHaven Government Bonds',
    description: 'Invest in government-backed bonds for maximum security and predictable income. The safest asset class.',
    key: 'safety',
  },
];

const ProductSuggestionInputSchema = z.object({
  goal: z.string().min(3, { message: 'Please describe your goal in more detail.' }),
  investments: z.string(), // Can be empty
});
export type ProductSuggestionInput = z.infer<typeof ProductSuggestionInputSchema>;

const ProductSuggestionOutputSchema = z.object({
  productName: z.string().describe('The name of the suggested product. Must be one of the actual product names provided.'),
  reason: z.string().describe('A personalized explanation for why this product was recommended, based on the user\'s goal.'),
});
export type ProductSuggestionOutput = z.infer<typeof ProductSuggestionOutputSchema>;


const suggestProductPrompt = ai.definePrompt({
    name: 'suggestProductPrompt',
    input: { schema: ProductSuggestionInputSchema },
    output: { schema: ProductSuggestionOutputSchema },
    prompt: `You are a friendly and knowledgeable financial advisor. Your goal is to recommend the best product to a user based on their financial goals.

Available products:
- FutureSecure Pension Plan: A stable, long-term investment plan for retirement. Low risk, steady returns.
- Aggressive Growth Mutual Fund: A high-risk, high-return fund for experienced investors focused on tech and global markets.
- IPO Early Access: Exclusive access to promising Initial Public Offerings.
- SafeHaven Government Bonds: Maximum security and predictable income.

User's financial goal: {{{goal}}}
User's current investments: {{{investments}}}

Based on the user's goal, suggest exactly one product from the list above. Provide a compelling, one-sentence reason why it's the best fit for them.
`,
});


const suggestProductFlow = ai.defineFlow(
  {
    name: 'suggestProductFlow',
    inputSchema: ProductSuggestionInputSchema,
    outputSchema: ProductSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await suggestProductPrompt(input);
    return output!;
  }
);

export async function suggestProduct(input: ProductSuggestionInput): Promise<ProductSuggestionOutput> {
  return suggestProductFlow(input);
}
