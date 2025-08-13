import { flow } from 'genkit/flow';
import { z } from 'zod';

// Mock product data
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

export const suggestProduct = flow(
  {
    name: 'suggestProduct',
    inputSchema: z.object({
      goal: z.string().min(3, { message: 'Please describe your goal in more detail.' }),
      investments: z.string(), // Can be empty
    }),
    outputSchema: z.object({
      productName: z.string(),
      reason: z.string(),
    }),
  },
  async ({ goal }) => {
    // This is a mock implementation. A real implementation would use an LLM.
    const goalLower = goal.toLowerCase();
    
    if (goalLower.includes('retire') || goalLower.includes('pension')) {
      const product = products.find(p => p.key === 'retirement')!;
      return {
        productName: product.name,
        reason: `Based on your goal of retirement, the "${product.name}" is an excellent choice for long-term, stable growth.`,
      };
    }
    
    if (goalLower.includes('grow') || goalLower.includes('aggressive') || goalLower.includes('high return')) {
      const product = products.find(p => p.key === 'growth')!;
      return {
        productName: product.name,
        reason: `Your interest in high growth aligns perfectly with our "${product.name}", which targets emerging market opportunities.`,
      };
    }

    if (goalLower.includes('safe') || goalLower.includes('secure') || goalLower.includes('low risk')) {
        const product = products.find(p => p.key === 'safety')!;
        return {
          productName: product.name,
          reason: `For those prioritizing capital preservation, "${product.name}" offers maximum security.`,
        };
    }

    const product = products.find(p => p.key === 'ipo')!;
    return {
      productName: product.name,
      reason: `For general wealth building and discovering new opportunities, our "${product.name}" product provides early access to exciting companies.`,
    };
  }
);
