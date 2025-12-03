import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersWhereInputSchema } from './usersWhereInputSchema';
import { usersUpdateWithoutProjectsInputSchema } from './usersUpdateWithoutProjectsInputSchema';
import { usersUncheckedUpdateWithoutProjectsInputSchema } from './usersUncheckedUpdateWithoutProjectsInputSchema';

export const usersUpdateToOneWithWhereWithoutProjectsInputSchema: z.ZodType<Prisma.usersUpdateToOneWithWhereWithoutProjectsInput> = z.strictObject({
  where: z.lazy(() => usersWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => usersUpdateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedUpdateWithoutProjectsInputSchema) ]),
});

export default usersUpdateToOneWithWhereWithoutProjectsInputSchema;
