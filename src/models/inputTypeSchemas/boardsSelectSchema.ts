import { z } from 'zod';
import type { Prisma } from './path/to/prisma/client';
import { projectsArgsSchema } from "../outputTypeSchemas/projectsArgsSchema"

export const boardsSelectSchema: z.ZodType<Prisma.boardsSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  projectId: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  deletedAt: z.boolean().optional(),
  project: z.union([z.boolean(),z.lazy(() => projectsArgsSchema)]).optional(),
}).strict()

export default boardsSelectSchema;
