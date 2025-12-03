import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsWhereUniqueInputSchema } from './boardsWhereUniqueInputSchema';
import { boardsCreateWithoutProjectInputSchema } from './boardsCreateWithoutProjectInputSchema';
import { boardsUncheckedCreateWithoutProjectInputSchema } from './boardsUncheckedCreateWithoutProjectInputSchema';

export const boardsCreateOrConnectWithoutProjectInputSchema: z.ZodType<Prisma.boardsCreateOrConnectWithoutProjectInput> = z.strictObject({
  where: z.lazy(() => boardsWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => boardsCreateWithoutProjectInputSchema), z.lazy(() => boardsUncheckedCreateWithoutProjectInputSchema) ]),
});

export default boardsCreateOrConnectWithoutProjectInputSchema;
