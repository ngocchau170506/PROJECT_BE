import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsUpdateWithoutBoardsInputSchema } from './projectsUpdateWithoutBoardsInputSchema';
import { projectsUncheckedUpdateWithoutBoardsInputSchema } from './projectsUncheckedUpdateWithoutBoardsInputSchema';
import { projectsCreateWithoutBoardsInputSchema } from './projectsCreateWithoutBoardsInputSchema';
import { projectsUncheckedCreateWithoutBoardsInputSchema } from './projectsUncheckedCreateWithoutBoardsInputSchema';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';

export const projectsUpsertWithoutBoardsInputSchema: z.ZodType<Prisma.projectsUpsertWithoutBoardsInput> = z.strictObject({
  update: z.union([ z.lazy(() => projectsUpdateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedUpdateWithoutBoardsInputSchema) ]),
  create: z.union([ z.lazy(() => projectsCreateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedCreateWithoutBoardsInputSchema) ]),
  where: z.lazy(() => projectsWhereInputSchema).optional(),
});

export default projectsUpsertWithoutBoardsInputSchema;
