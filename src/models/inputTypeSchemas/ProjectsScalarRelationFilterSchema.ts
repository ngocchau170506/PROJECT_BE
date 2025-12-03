import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';

export const ProjectsScalarRelationFilterSchema: z.ZodType<Prisma.ProjectsScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => projectsWhereInputSchema).optional(),
  isNot: z.lazy(() => projectsWhereInputSchema).optional(),
});

export default ProjectsScalarRelationFilterSchema;
