import { z } from "zod";

import { ROLES } from "./roles";

export const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 128;

const email = z
  .string({ required_error: "Enter an email address." })
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(254, "Email address is too long.");

const newPassword = z
  .string({ required_error: "Enter a password." })
  .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`)
  .max(PASSWORD_MAX_LENGTH, `Password must be at most ${PASSWORD_MAX_LENGTH} characters.`);

const confirmPassword = z.string({ required_error: "Confirm the password." });

const role = z.enum(ROLES, { errorMap: () => ({ message: "Choose a valid role." }) });

const passwordsMatch = {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
};

export const userIdSchema = z.number().int().positive();

export const loginSchema = z.object({
  email,
  password: z.string().min(1).max(PASSWORD_MAX_LENGTH),
});

export const setupSchema = z
  .object({
    token: z.string({ required_error: "Enter the setup token." }).min(1, "Enter the setup token."),
    email,
    password: newPassword,
    confirmPassword,
  })
  .refine((data) => data.password === data.confirmPassword, passwordsMatch);

export const createUserSchema = z
  .object({ email, role, password: newPassword, confirmPassword })
  .refine((data) => data.password === data.confirmPassword, passwordsMatch);

export const updateUserSchema = z.object({ email, role });

export const resetPasswordSchema = z
  .object({ password: newPassword, confirmPassword })
  .refine((data) => data.password === data.confirmPassword, passwordsMatch);

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string({ required_error: "Enter your current password." })
      .min(1, "Enter your current password.")
      .max(PASSWORD_MAX_LENGTH),
    password: newPassword,
    confirmPassword,
  })
  .refine((data) => data.password === data.confirmPassword, passwordsMatch);

export function firstIssue(error: z.ZodError) {
  return error.issues[0]?.message ?? "Check the form and try again.";
}
