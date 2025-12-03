import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';
import { projectsUpdateWithoutOwnerInputSchema } from './projectsUpdateWithoutOwnerInputSchema';
import { projectsUncheckedUpdateWithoutOwnerInputSchema } from './projectsUncheckedUpdateWithoutOwnerInputSchema';
import { projectsCreateWithoutOwnerInputSchema } from './projectsCreateWithoutOwnerInputSchema';
import { projectsUncheckedCreateWithoutOwnerInputSchema } from './projectsUncheckedCreateWithoutOwnerInputSchema';

export const projectsUpsertWithWhereUniqueWithoutOwnerInputSchema: z.ZodType<Prisma.projectsUpsertWithWhereUniqueWithoutOwnerInput> = z.strictObject({
  where: z.lazy(() => projectsWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => projectsUpdateWithoutOwnerInputSchema), z.lazy(() => projectsUncheckedUpdateWithoutOwnerInputSchema) ]),
  create: z.union([ z.lazy(() => projectsCreateWithoutOwnerInputSchema), z.lazy(() => projectsUncheckedCreateWithoutOwnerInputSchema) ]),
});

export default projectsUpsertWithWhereUniqueWithoutOwnerInputSchema;
