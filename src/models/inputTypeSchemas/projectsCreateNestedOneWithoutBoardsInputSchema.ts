import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsCreateWithoutBoardsInputSchema } from './projectsCreateWithoutBoardsInputSchema';
import { projectsUncheckedCreateWithoutBoardsInputSchema } from './projectsUncheckedCreateWithoutBoardsInputSchema';
import { projectsCreateOrConnectWithoutBoardsInputSchema } from './projectsCreateOrConnectWithoutBoardsInputSchema';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';

export const projectsCreateNestedOneWithoutBoardsInputSchema: z.ZodType<Prisma.projectsCreateNestedOneWithoutBoardsInput> = z.strictObject({
  create: z.union([ z.lazy(() => projectsCreateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedCreateWithoutBoardsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => projectsCreateOrConnectWithoutBoardsInputSchema).optional(),
  connect: z.lazy(() => projectsWhereUniqueInputSchema).optional(),
});

export default projectsCreateNestedOneWithoutBoardsInputSchema;
