import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const registerSchema = loginSchema;

export const bookingCreateSchema = z.object({
  companyId: z.string().uuid(),
  vehicleId: z.string().uuid(),
  projectRef: z.string().min(1),
  department: z.string().min(1),
  startAt: z.string().min(1),
  endAt: z.string().min(1),
  notes: z.string().optional(),
  requestedSpotCode: z.string().optional()
});