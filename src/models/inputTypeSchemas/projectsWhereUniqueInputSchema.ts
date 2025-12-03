import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';
import { StringFilterSchema } from './StringFilterSchema';
import { StringNullableFilterSchema } from './StringNullableFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';
import { DateTimeNullableFilterSchema } from './DateTimeNullableFilterSchema';
import { UsersNullableScalarRelationFilterSchema } from './UsersNullableScalarRelationFilterSchema';
import { usersWhereInputSchema } from './usersWhereInputSchema';
import { BoardsListRelationFilterSchema } from './BoardsListRelationFilterSchema';

export const projectsWhereUniqueInputSchema: z.ZodType<Prisma.projectsWhereUniqueInput> = z.object({
  id: z.uuid(),
})
.and(z.strictObject({
  id: z.uuid().optional(),
  AND: z.union([ z.lazy(() => projectsWhereInputSchema), z.lazy(() => projectsWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => projectsWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => projectsWhereInputSchema), z.lazy(() => projectsWhereInputSchema).array() ]).optional(),
  name: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  description: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  status: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  ownerId: z.union([ z.lazy(() => StringNullableFilterSchema), z.string() ]).optional().nullable(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  deletedAt: z.union([ z.lazy(() => DateTimeNullableFilterSchema), z.coerce.date() ]).optional().nullable(),
  owner: z.union([ z.lazy(() => UsersNullableScalarRelationFilterSchema), z.lazy(() => usersWhereInputSchema) ]).optional().nullable(),
  boards: z.lazy(() => BoardsListRelationFilterSchema).optional(),
}));

export default projectsWhereUniqueInputSchema;
