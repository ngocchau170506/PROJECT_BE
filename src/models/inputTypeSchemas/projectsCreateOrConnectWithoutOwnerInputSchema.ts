import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';
import { projectsCreateWithoutOwnerInputSchema } from './projectsCreateWithoutOwnerInputSchema';
import { projectsUncheckedCreateWithoutOwnerInputSchema } from './projectsUncheckedCreateWithoutOwnerInputSchema';

export const projectsCreateOrConnectWithoutOwnerInputSchema: z.ZodType<Prisma.projectsCreateOrConnectWithoutOwnerInput> = z.strictObject({
  where: z.lazy(() => projectsWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => projectsCreateWithoutOwnerInputSchema), z.lazy(() => projectsUncheckedCreateWithoutOwnerInputSchema) ]),
});

export default projectsCreateOrConnectWithoutOwnerInputSchema;
