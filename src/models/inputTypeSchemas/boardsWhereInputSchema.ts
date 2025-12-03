import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { DateTimeNullableFilterSchema } from './DateTimeNullableFilterSchema';
import { ProjectsScalarRelationFilterSchema } from './ProjectsScalarRelationFilterSchema';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';

export const boardsWhereInputSchema: z.ZodType<Prisma.boardsWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => boardsWhereInputSchema), z.lazy(() => boardsWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => boardsWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => boardsWhereInputSchema), z.lazy(() => boardsWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  projectId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  deletedAt: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  project: z.union([ z.lazy(() => ProjectsScalarRelationFilterSchema), z.lazy(() => projectsWhereInputSchema) ]).optional(),
});

export default boardsWhereInputSchema;
