import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsCreateWithoutOwnerInputSchema } from './projectsCreateWithoutOwnerInputSchema';
import { projectsUncheckedCreateWithoutOwnerInputSchema } from './projectsUncheckedCreateWithoutOwnerInputSchema';
import { projectsCreateOrConnectWithoutOwnerInputSchema } from './projectsCreateOrConnectWithoutOwnerInputSchema';
import { projectsUpsertWithWhereUniqueWithoutOwnerInputSchema } from './projectsUpsertWithWhereUniqueWithoutOwnerInputSchema';
import { projectsCreateManyOwnerInputEnvelopeSchema } from './projectsCreateManyOwnerInputEnvelopeSchema';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';
import { projectsUpdateWithWhereUniqueWithoutOwnerInputSchema } from './projectsUpdateWithWhereUniqueWithoutOwnerInputSchema';
import { projectsUpdateManyWithWhereWithoutOwnerInputSchema } from './projectsUpdateManyWithWhereWithoutOwnerInputSchema';
import { projectsScalarWhereInputSchema } from './projectsScalarWhereInputSchema';

export const projectsUncheckedUpdateManyWithoutOwnerNestedInputSchema: z.ZodType<Prisma.projectsUncheckedUpdateManyWithoutOwnerNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => projectsCreateWithoutOwnerInputSchema), z.lazy(() => projectsCreateWithoutOwnerInputSchema).array(), z.lazy(() => projectsUncheckedCreateWithoutOwnerInputSchema), z.lazy(() => projectsUncheckedCreateWithoutOwnerInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => projectsCreateOrConnectWithoutOwnerInputSchema), z.lazy(() => projectsCreateOrConnectWithoutOwnerInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => projectsUpsertWithWhereUniqueWithoutOwnerInputSchema), z.lazy(() => projectsUpsertWithWhereUniqueWithoutOwnerInputSchema).array() ]).optional(),
  createMany: z.lazy(() => projectsCreateManyOwnerInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => projectsWhereUniqueInputSchema), z.lazy(() => projectsWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => projectsWhereUniqueInputSchema), z.lazy(() => projectsWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => projectsWhereUniqueInputSchema), z.lazy(() => projectsWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => projectsWhereUniqueInputSchema), z.lazy(() => projectsWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => projectsUpdateWithWhereUniqueWithoutOwnerInputSchema), z.lazy(() => projectsUpdateWithWhereUniqueWithoutOwnerInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => projectsUpdateManyWithWhereWithoutOwnerInputSchema), z.lazy(() => projectsUpdateManyWithWhereWithoutOwnerInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => projectsScalarWhereInputSchema), z.lazy(() => projectsScalarWhereInputSchema).array() ]).optional(),
});

export default projectsUncheckedUpdateManyWithoutOwnerNestedInputSchema;
