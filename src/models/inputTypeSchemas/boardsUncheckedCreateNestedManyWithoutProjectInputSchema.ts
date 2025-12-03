import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsCreateWithoutProjectInputSchema } from './boardsCreateWithoutProjectInputSchema';
import { boardsUncheckedCreateWithoutProjectInputSchema } from './boardsUncheckedCreateWithoutProjectInputSchema';
import { boardsCreateOrConnectWithoutProjectInputSchema } from './boardsCreateOrConnectWithoutProjectInputSchema';
import { boardsCreateManyProjectInputEnvelopeSchema } from './boardsCreateManyProjectInputEnvelopeSchema';
import { boardsWhereUniqueInputSchema } from './boardsWhereUniqueInputSchema';

export const boardsUncheckedCreateNestedManyWithoutProjectInputSchema: z.ZodType<Prisma.boardsUncheckedCreateNestedManyWithoutProjectInput> = z.strictObject({
  create: z.union([ z.lazy(() => boardsCreateWithoutProjectInputSchema), z.lazy(() => boardsCreateWithoutProjectInputSchema).array(), z.lazy(() => boardsUncheckedCreateWithoutProjectInputSchema), z.lazy(() => boardsUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => boardsCreateOrConnectWithoutProjectInputSchema), z.lazy(() => boardsCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => boardsCreateManyProjectInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => boardsWhereUniqueInputSchema), z.lazy(() => boardsWhereUniqueInputSchema).array() ]).optional(),
});

export default boardsUncheckedCreateNestedManyWithoutProjectInputSchema;
