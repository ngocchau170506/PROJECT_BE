import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsWhereUniqueInputSchema } from './boardsWhereUniqueInputSchema';
import { boardsUpdateWithoutProjectInputSchema } from './boardsUpdateWithoutProjectInputSchema';
import { boardsUncheckedUpdateWithoutProjectInputSchema } from './boardsUncheckedUpdateWithoutProjectInputSchema';
import { boardsCreateWithoutProjectInputSchema } from './boardsCreateWithoutProjectInputSchema';
import { boardsUncheckedCreateWithoutProjectInputSchema } from './boardsUncheckedCreateWithoutProjectInputSchema';

export const boardsUpsertWithWhereUniqueWithoutProjectInputSchema: z.ZodType<Prisma.boardsUpsertWithWhereUniqueWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => boardsWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => boardsUpdateWithoutProjectInputSchema), z.lazy(() => boardsUncheckedUpdateWithoutProjectInputSchema) ]),
  create: z.union([ z.lazy(() => boardsCreateWithoutProjectInputSchema), z.lazy(() => boardsUncheckedCreateWithoutProjectInputSchema) ]),
});

export default boardsUpsertWithWhereUniqueWithoutProjectInputSchema;
