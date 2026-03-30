import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email or phone is required").superRefine((value, ctx) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(value)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Enter a valid email or phone number",
    });
  }
}),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters")
    .refine((val) => !/\s/.test(val), {
      message: "Password cannot contain spaces",
    }),
});