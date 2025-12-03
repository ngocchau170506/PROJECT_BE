import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsWhereUniqueInputSchema } from './projectsWhereUniqueInputSchema';
import { projectsUpdateWithoutOwnerInputSchema } from './projectsUpdateWithoutOwnerInputSchema';
import { projectsUncheckedUpdateWithoutOwnerInputSchema } from './projectsUncheckedUpdateWithoutOwnerInputSchema';

export const projectsUpdateWithWhereUniqueWithoutOwnerInputSchema: z.ZodType<Prisma.projectsUpdateWithWhereUniqueWithoutOwnerInput> = z.strictObject({
  where: z.lazy(() => projectsWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => projectsUpdateWithoutOwnerInputSchema), z.lazy(() => projectsUncheckedUpdateWithoutOwnerInputSchema) ]),
});

export default projectsUpdateWithWhereUniqueWithoutOwnerInputSchema;
