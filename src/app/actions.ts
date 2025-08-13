
'use server';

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
