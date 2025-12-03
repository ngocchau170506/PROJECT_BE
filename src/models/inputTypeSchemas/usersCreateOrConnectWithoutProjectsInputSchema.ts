import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersWhereUniqueInputSchema } from './usersWhereUniqueInputSchema';
import { usersCreateWithoutProjectsInputSchema } from './usersCreateWithoutProjectsInputSchema';
import { usersUncheckedCreateWithoutProjectsInputSchema } from './usersUncheckedCreateWithoutProjectsInputSchema';

export const usersCreateOrConnectWithoutProjectsInputSchema: z.ZodType<Prisma.usersCreateOrConnectWithoutProjectsInput> = z.strictObject({
  where: z.lazy(() => usersWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => usersCreateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedCreateWithoutProjectsInputSchema) ]),
});

export default usersCreateOrConnectWithoutProjectsInputSchema;
