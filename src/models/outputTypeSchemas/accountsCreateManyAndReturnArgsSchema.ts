import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { accountsCreateManyInputSchema } from '../inputTypeSchemas/accountsCreateManyInputSchema'

export const accountsCreateManyAndReturnArgsSchema: z.ZodType<Prisma.accountsCreateManyAndReturnArgs> = z.object({
  data: z.union([ accountsCreateManyInputSchema, accountsCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export default accountsCreateManyAndReturnArgsSchema;
