import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsWhereUniqueInputSchema } from './boardsWhereUniqueInputSchema';
import { boardsUpdateWithoutProjectInputSchema } from './boardsUpdateWithoutProjectInputSchema';
import { boardsUncheckedUpdateWithoutProjectInputSchema } from './boardsUncheckedUpdateWithoutProjectInputSchema';

export const boardsUpdateWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.boardsUpdateWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => boardsWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => boardsUpdateWithoutProjectInputSchema), z.lazy(() => boardsUncheckedUpdateWithoutProjectInputSchema) ]),
});

export default boardsUpdateWithWhereUniqueWithoutProjectInputSchema;
