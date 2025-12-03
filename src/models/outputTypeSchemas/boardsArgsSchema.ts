import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { boardsSelectSchema } from '../inputTypeSchemas/boardsSelectSchema';
import { boardsIncludeSchema } from '../inputTypeSchemas/boardsIncludeSchema';

export const boardsArgsSchema: z.ZodType<Prisma.boardsDefaultArgs> = z.object({
  select: z.lazy(() => boardsSelectSchema).optional(),
  include: z.lazy(() => boardsIncludeSchema).optional(),
}).strict();

export default boardsArgsSchema;
