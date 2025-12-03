import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsCreateManyInputSchema } from '../inputTypeSchemas/boardsCreateManyInputSchema'

export const boardsCreateManyArgsSchema: z.ZodType<Prisma.boardsCreateManyArgs> = z.object({
  data: z.union([ boardsCreateManyInputSchema, boardsCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default boardsCreateManyArgsSchema;
