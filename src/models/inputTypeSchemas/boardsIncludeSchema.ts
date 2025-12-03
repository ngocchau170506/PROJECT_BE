import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsArgsSchema } from "../outputTypeSchemas/projectsArgsSchema"

export const boardsIncludeSchema: z.ZodType<Prisma.boardsInclude> = z.object({
  project: z.union([z.boolean(),z.lazy(() => projectsArgsSchema)]).optional(),
}).strict();

export default boardsIncludeSchema;
