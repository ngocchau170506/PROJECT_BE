import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';

export const BoolFieldUpdateOperationsInputSchema: z.ZodType<Prisma.BoolFieldUpdateOperationsInput> = z.strictObject({
  set: z.boolean().optional(),
});

export default BoolFieldUpdateOperationsInputSchema;
