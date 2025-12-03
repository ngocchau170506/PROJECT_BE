import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { DateTimeNullableFilterSchema } from './DateTimeNullableFilterSchema';

export const boardsScalarWhereInputSchema: z.ZodType<Prisma.boardsScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => boardsScalarWhereInputSchema), z.lazy(() => boardsScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => boardsScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => boardsScalarWhereInputSchema), z.lazy(() => boardsScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  projectId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  deletedAt: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
});

export default boardsScalarWhereInputSchema;
