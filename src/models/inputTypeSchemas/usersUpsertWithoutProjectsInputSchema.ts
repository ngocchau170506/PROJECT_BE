import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersUpdateWithoutProjectsInputSchema } from './usersUpdateWithoutProjectsInputSchema';
import { usersUncheckedUpdateWithoutProjectsInputSchema } from './usersUncheckedUpdateWithoutProjectsInputSchema';
import { usersCreateWithoutProjectsInputSchema } from './usersCreateWithoutProjectsInputSchema';
import { usersUncheckedCreateWithoutProjectsInputSchema } from './usersUncheckedCreateWithoutProjectsInputSchema';
import { usersWhereInputSchema } from './usersWhereInputSchema';

export const usersUpsertWithoutProjectsInputSchema: z.ZodType<Prisma.usersUpsertWithoutProjectsInput> = z.strictObject({
  update: z.union([ z.lazy(() => usersUpdateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedUpdateWithoutProjectsInputSchema) ]),
  create: z.union([ z.lazy(() => usersCreateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedCreateWithoutProjectsInputSchema) ]),
  where: z.lazy(() => usersWhereInputSchema).optional(),
});

export default usersUpsertWithoutProjectsInputSchema;
