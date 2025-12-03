import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsCreateWithoutOwnerInputSchema } from './projectsCreateWithoutOwnerInputSchema';
import { projectsUncheckedCreateWithoutOwnerInputSchema } from './projectsUncheckedCreateWithoutOwnerInputSchema';
import { projectsCreateOrConnectWithoutOwnerInputSchema } from './projectsCreateOrConnectWithoutOwnerInputSchema';
import { projectsCreateManyOwnerInputEnvelopeSchema } from './projectsCreateManyOwnerInputEnvelopeSchema';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';

export const projectsUncheckedCreateNestedManyWithoutOwnerInputSchema: z.ZodType<Prisma.projectsUncheckedCreateNestedManyWithoutOwnerInput> = z.strictObject({
  create: z.union([ z.lazy(() => projectsCreateWithoutOwnerInputSchema), z.lazy(() => projectsCreateWithoutOwnerInputSchema).array(), z.lazy(() => projectsUncheckedCreateWithoutOwnerInputSchema), z.lazy(() => projectsUncheckedCreateWithoutOwnerInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => projectsCreateOrConnectWithoutOwnerInputSchema), z.lazy(() => projectsCreateOrConnectWithoutOwnerInputSchema).array() ]).optional(),
  createMany: z.lazy(() => projectsCreateManyOwnerInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => projectsWhereUniqueInputSchema), z.lazy(() => projectsWhereUniqueInputSchema).array() ]).optional(),
});

export default projectsUncheckedCreateNestedManyWithoutOwnerInputSchema;
