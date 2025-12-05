import { z } from 'zod';

export const threatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);

export const spiritStatusSchema = z.enum(['Active', 'Captured']);

export const spiritSchema = z.object({
    id: z.string(),
    name: z.string(),
    threatLevel: threatLevelSchema,
    location: z.string(),
    status: spiritStatusSchema,
});

export const spiritsResponseSchema = z.array(spiritSchema);
