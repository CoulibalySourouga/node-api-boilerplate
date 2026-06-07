import { z } from 'zod';

export const chatSchema = z.object({
  message: z.string().min(1, 'Le message est requis').max(2000),
  systemPrompt: z.string().max(500).optional(),
  history: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string(),
    })
  ).optional().default([]),
});