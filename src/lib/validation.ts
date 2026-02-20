import { z } from 'zod';

export const cycleInputSchema = z.object({
  lastPeriodStart: z.string().min(1),
  cycleLength: z.number().min(20).max(45),
  periodLength: z.number().min(2).max(10),
  lutealLength: z.number().min(10).max(16),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
