import { z } from 'zod';

const passwordRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

export const userSchema = z.object({
  name: z.string()
    .min(20, "Name must be at least 20 characters")
    .max(60, "Name cannot exceed 60 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password cannot exceed 16 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(passwordRegex, "Password must contain at least one special character"),
  address: z.string().max(400, "Address cannot exceed 400 characters").optional().or(z.literal('')),
});

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password cannot exceed 16 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(passwordRegex, "Password must contain at least one special character"),
  confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const ratingSchema = z.object({
  rating: z.coerce.number({ invalid_type_error: "Please select a rating" }).int().min(1, "Rating must be at least 1").max(5, "Rating cannot exceed 5")
});
