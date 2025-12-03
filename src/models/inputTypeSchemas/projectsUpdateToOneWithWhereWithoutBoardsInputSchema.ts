import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereInputSchema } from './projectsWhereInputSchema';
import { projectsUpdateWithoutBoardsInputSchema } from './projectsUpdateWithoutBoardsInputSchema';
import { projectsUncheckedUpdateWithoutBoardsInputSchema } from './projectsUncheckedUpdateWithoutBoardsInputSchema';

export const projectsUpdateToOneWithWhereWithoutBoardsInputSchema: z.ZodType<Prisma.projectsUpdateToOneWithWhereWithoutBoardsInput> = z.strictObject({
  where: z.lazy(() => projectsWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => projectsUpdateWithoutBoardsInputSchema), z.lazy(() => projectsUncheckedUpdateWithoutBoardsInputSchema) ]),
});

export default projectsUpdateToOneWithWhereWithoutBoardsInputSchema;
