import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsWhereInputSchema } from './boardsWhereInputSchema';

export const BoardsListRelationFilterSchema: z.ZodType<Prisma.BoardsListRelationFilter> = z.strictObject({
  every: z.lazy(() => boardsWhereInputSchema).optional(),
  some: z.lazy(() => boardsWhereInputSchema).optional(),
  none: z.lazy(() => boardsWhereInputSchema).optional(),
});

export default BoardsListRelationFilterSchema;
