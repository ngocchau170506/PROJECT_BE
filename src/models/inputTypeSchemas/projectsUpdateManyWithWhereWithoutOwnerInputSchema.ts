import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsScalarWhereInputSchema } from './projectsScalarWhereInputSchema';
import { projectsUpdateManyMutationInputSchema } from './projectsUpdateManyMutationInputSchema';
import { projectsUncheckedUpdateManyWithoutOwnerInputSchema } from './projectsUncheckedUpdateManyWithoutOwnerInputSchema';

export const projectsUpdateManyWithWhereWithoutOwnerInputSchema: z.ZodType<Prisma.projectsUpdateManyWithWhereWithoutOwnerInput> = z.strictObject({
  where: z.lazy(() => projectsScalarWhereInputSchema),
  data: z.union([ z.lazy(() => projectsUpdateManyMutationInputSchema), z.lazy(() => projectsUncheckedUpdateManyWithoutOwnerInputSchema) ]),
});

export default projectsUpdateManyWithWhereWithoutOwnerInputSchema;
