import { z } from "zod";
export const androidBetaSchema = z.object({
  email: z
    .string()
    .trim()
    .email()
    .max(254)
    .transform((v) => v.toLowerCase()),
  consent: z.literal(true),
  locale: z.enum(["ru", "en", "kk"]),
  website: z.string().max(0).optional(),
});
