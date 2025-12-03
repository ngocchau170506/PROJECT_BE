import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';

export const ProjectsListRelationFilterSchema: z.ZodType<Prisma.ProjectsListRelationFilter> = z.strictObject({
  every: z.lazy(() => projectsWhereInputSchema).optional(),
  some: z.lazy(() => projectsWhereInputSchema).optional(),
  none: z.lazy(() => projectsWhereInputSchema).optional(),
});

export default ProjectsListRelationFilterSchema;
