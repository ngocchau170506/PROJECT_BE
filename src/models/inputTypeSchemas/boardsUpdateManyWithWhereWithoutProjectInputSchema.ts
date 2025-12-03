import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsScalarWhereInputSchema } from './boardsScalarWhereInputSchema';
import { boardsUpdateManyMutationInputSchema } from './boardsUpdateManyMutationInputSchema';
import { boardsUncheckedUpdateManyWithoutProjectInputSchema } from './boardsUncheckedUpdateManyWithoutProjectInputSchema';

export const boardsUpdateManyWithWhereWithoutProjectInputSchema: z.ZodType<Prisma.boardsUpdateManyWithWhereWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => boardsScalarWhereInputSchema),
  data: z.union([ z.lazy(() => boardsUpdateManyMutationInputSchema), z.lazy(() => boardsUncheckedUpdateManyWithoutProjectInputSchema) ]),
});

export default boardsUpdateManyWithWhereWithoutProjectInputSchema;
