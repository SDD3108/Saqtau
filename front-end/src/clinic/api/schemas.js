import { z } from "zod";
const text = z.string().trim().min(1).max(200);
export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((v) => {
    const d = new Date(v + "T00:00:00Z");
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
  });
export function ageOn(birthDate, today = new Date()) {
  const born = new Date(birthDate + "T00:00:00Z");
  let age = today.getUTCFullYear() - born.getUTCFullYear();
  if (
    today.getUTCMonth() < born.getUTCMonth() ||
    (today.getUTCMonth() === born.getUTCMonth() &&
      today.getUTCDate() < born.getUTCDate())
  )
    age--;
  return age;
}
export const adultDate = dateSchema.refine((v) => {
  const age = ageOn(v);
  return age >= 18 && age < 130;
});
export const phoneSchema = z.string().regex(/^\+[1-9]\d{7,14}$/);
export const emailSchema = z.string().trim().email().max(254);
export const patientSchema = z.object({
  name: text,
  number: text,
  birthDate: adultDate,
  sex: z.enum(["male", "female", "unspecified"]),
  phone: phoneSchema,
  email: emailSchema,
  months: z.coerce.number().refine((v) => [1, 3, 6].includes(v)),
});
export const medicationSchema = z
  .object({
    name: text,
    dose: text,
    instructions: z.string().max(4000),
    times: z
      .array(z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/))
      .min(1)
      .max(12)
      .refine((v) => new Set(v).size === v.length),
    startDate: dateSchema,
    endDate: dateSchema,
  })
  .refine((v) => v.startDate <= v.endDate);
export function validate(schema, data) {
  const r = schema.safeParse(data);
  if (!r.success)
    throw { code: "invalid", details: r.error.flatten().fieldErrors };
  return r.data;
}
export function formObject(form) {
  return Object.fromEntries(form.entries());
}

