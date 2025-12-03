import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { boardsCreateWithoutProjectInputSchema } from './boardsCreateWithoutProjectInputSchema';
import { boardsUncheckedCreateWithoutProjectInputSchema } from './boardsUncheckedCreateWithoutProjectInputSchema';
import { boardsCreateOrConnectWithoutProjectInputSchema } from './boardsCreateOrConnectWithoutProjectInputSchema';
import { boardsUpsertWithWhereUniqueWithoutProjectInputSchema } from './boardsUpsertWithWhereUniqueWithoutProjectInputSchema';
import { boardsCreateManyProjectInputEnvelopeSchema } from './boardsCreateManyProjectInputEnvelopeSchema';
import { boardsWhereUniqueInputSchema } from './boardsWhereUniqueInputSchema';
import { boardsUpdateWithWhereUniqueWithoutProjectInputSchema } from './boardsUpdateWithWhereUniqueWithoutProjectInputSchema';
import { boardsUpdateManyWithWhereWithoutProjectInputSchema } from './boardsUpdateManyWithWhereWithoutProjectInputSchema';
import { boardsScalarWhereInputSchema } from './boardsScalarWhereInputSchema';

export const boardsUncheckedUpdateManyWithoutProjectNestedInputSchema: z.ZodType<Prisma.boardsUncheckedUpdateManyWithoutProjectNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => boardsCreateWithoutProjectInputSchema), z.lazy(() => boardsCreateWithoutProjectInputSchema).array(), z.lazy(() => boardsUncheckedCreateWithoutProjectInputSchema), z.lazy(() => boardsUncheckedCreateWithoutProjectInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => boardsCreateOrConnectWithoutProjectInputSchema), z.lazy(() => boardsCreateOrConnectWithoutProjectInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => boardsUpsertWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => boardsUpsertWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  createMany: z.lazy(() => boardsCreateManyProjectInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => boardsWhereUniqueInputSchema), z.lazy(() => boardsWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => boardsWhereUniqueInputSchema), z.lazy(() => boardsWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => boardsWhereUniqueInputSchema), z.lazy(() => boardsWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => boardsWhereUniqueInputSchema), z.lazy(() => boardsWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => boardsUpdateWithWhereUniqueWithoutProjectInputSchema), z.lazy(() => boardsUpdateWithWhereUniqueWithoutProjectInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => boardsUpdateManyWithWhereWithoutProjectInputSchema), z.lazy(() => boardsUpdateManyWithWhereWithoutProjectInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => boardsScalarWhereInputSchema), z.lazy(() => boardsScalarWhereInputSchema).array() ]).optional(),
});

export default boardsUncheckedUpdateManyWithoutProjectNestedInputSchema;
