import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';
import { projectsCreateWithoutBoardsInputSchema } from './projectsCreateWithoutBoardsInputSchema';
import { projectsUncheckedCreateWithoutBoardsInputSchema } from './projectsUncheckedCreateWithoutBoardsInputSchema';

export const projectsCreateOrConnectWithoutBoardsInputSchema: z.ZodType<Prisma.projectsCreateOrConnectWithoutBoardsInput> = z.strictObject({
  where: z.lazy(() => projectsWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => projectsCreateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedCreateWithoutBoardsInputSchema) ]),
});

export default projectsCreateOrConnectWithoutBoardsInputSchema;
