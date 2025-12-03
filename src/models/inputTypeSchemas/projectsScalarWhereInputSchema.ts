import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { DateTimeNullableFilterSchema } from './DateTimeNullableFilterSchema';

export const projectsScalarWhereInputSchema: z.ZodType<Prisma.projectsScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => projectsScalarWhereInputSchema), z.lazy(() => projectsScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => projectsScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => projectsScalarWhereInputSchema), z.lazy(() => projectsScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  status: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  ownerId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  deletedAt: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
});

export default projectsScalarWhereInputSchema;
