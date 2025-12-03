import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsCreateWithoutBoardsInputSchema } from './projectsCreateWithoutBoardsInputSchema';
import { projectsUncheckedCreateWithoutBoardsInputSchema } from './projectsUncheckedCreateWithoutBoardsInputSchema';
import { projectsCreateOrConnectWithoutBoardsInputSchema } from './projectsCreateOrConnectWithoutBoardsInputSchema';
import { projectsUpsertWithoutBoardsInputSchema } from './projectsUpsertWithoutBoardsInputSchema';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';
import { projectsUpdateToOneWithWhereWithoutBoardsInputSchema } from './projectsUpdateToOneWithWhereWithoutBoardsInputSchema';
import { projectsUpdateWithoutBoardsInputSchema } from './projectsUpdateWithoutBoardsInputSchema';
import { projectsUncheckedUpdateWithoutBoardsInputSchema } from './projectsUncheckedUpdateWithoutBoardsInputSchema';

export const projectsUpdateOneRequiredWithoutBoardsNestedInputSchema: z.ZodType<Prisma.projectsUpdateOneRequiredWithoutBoardsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => projectsCreateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedCreateWithoutBoardsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => projectsCreateOrConnectWithoutBoardsInputSchema).optional(),
  upsert: z.lazy(() => projectsUpsertWithoutBoardsInputSchema).optional(),
  connect: z.lazy(() => projectsWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => projectsUpdateToOneWithWhereWithoutBoardsInputSchema), z.lazy(() => projectsUpdateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedUpdateWithoutBoardsInputSchema) ]).optional(),
});

export default projectsUpdateOneRequiredWithoutBoardsNestedInputSchema;
