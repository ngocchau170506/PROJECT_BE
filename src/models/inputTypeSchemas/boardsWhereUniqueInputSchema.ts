import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsWhereInputSchema } from './boardsWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { DateTimeNullableFilterSchema } from './DateTimeNullableFilterSchema';
import { ProjectsScalarRelationFilterSchema } from './ProjectsScalarRelationFilterSchema';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';

export const boardsWhereUniqueInputSchema: z.ZodType<Prisma.boardsWhereUniqueInput> = z.object({
  id: z.uuid(),
})
.and(z.strictObject({
  id: z.uuid().optional(),
  AND: z.union([ z.lazy(() => boardsWhereInputSchema), z.lazy(() => boardsWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => boardsWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => boardsWhereInputSchema), z.lazy(() => boardsWhereInputSchema).array() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  projectId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  deletedAt: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  project: z.union([ z.lazy(() => ProjectsScalarRelationFilterSchema), z.lazy(() => projectsWhereInputSchema) ]).optional(),
}));

export default boardsWhereUniqueInputSchema;
