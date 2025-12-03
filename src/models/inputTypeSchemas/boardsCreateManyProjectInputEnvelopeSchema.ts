import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsCreateManyProjectInputSchema } from './boardsCreateManyProjectInputSchema';

export const boardsCreateManyProjectInputEnvelopeSchema: z.ZodType<Prisma.boardsCreateManyProjectInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => boardsCreateManyProjectInputSchema), z.lazy(() => boardsCreateManyProjectInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default boardsCreateManyProjectInputEnvelopeSchema;
