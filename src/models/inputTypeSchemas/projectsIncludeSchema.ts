import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { usersArgsSchema } from "../outputTypeSchemas/usersArgsSchema"
import { boardsFindManyArgsSchema } from "../outputTypeSchemas/boardsFindManyArgsSchema"
import { ProjectsCountOutputTypeArgsSchema } from "../outputTypeSchemas/ProjectsCountOutputTypeArgsSchema"

export const projectsIncludeSchema: z.ZodType<Prisma.projectsInclude> = z.object({
  owner: z.union([z.boolean(),z.lazy(() => usersArgsSchema)]).optional(),
  boards: z.union([z.boolean(),z.lazy(() => boardsFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ProjectsCountOutputTypeArgsSchema)]).optional(),
}).strict();

export default projectsIncludeSchema;
