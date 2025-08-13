'use server';

import { suggestProduct } from '@/ai/flows/productSuggester';
import { z } from 'zod';

const emailSchema = z.object({
    email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export async function captureEmailAction(prevState: any, formData: FormData) {
  const validatedFields = emailSchema.safeParse({
    email: formData.get('email'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.errors[0].message,
      success: false,
    };
  }
  
  console.log(`Email captured: ${validatedFields.data.email}`);

  return {
    message: 'Thank you for subscribing!',
    success: true,
  };
}


const suggestionSchema = z.object({
    goal: z.string().min(3, { message: "Please elaborate on your financial goal." }),
    investments: z.string(),
});

export async function getProductSuggestionAction(prevState: any, formData: FormData) {
    const validatedFields = suggestionSchema.safeParse({
        goal: formData.get('goal'),
        investments: formData.get('investments'),
    });

    if (!validatedFields.success) {
        return {
            ...prevState,
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        const result = await suggestProduct(validatedFields.data);
        return { suggestion: result, errors: null };
    } catch (error) {
        return {
            ...prevState,
            errors: { _form: ['An error occurred while generating your suggestion. Please try again.'] },
        }
    }
}
