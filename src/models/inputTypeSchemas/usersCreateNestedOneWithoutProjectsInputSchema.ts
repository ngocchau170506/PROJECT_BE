import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersCreateWithoutProjectsInputSchema } from './usersCreateWithoutProjectsInputSchema';
import { usersUncheckedCreateWithoutProjectsInputSchema } from './usersUncheckedCreateWithoutProjectsInputSchema';
import { usersCreateOrConnectWithoutProjectsInputSchema } from './usersCreateOrConnectWithoutProjectsInputSchema';
import { usersWhereUniqueInputSchema } from './usersWhereUniqueInputSchema';

export const usersCreateNestedOneWithoutProjectsInputSchema: z.ZodType<Prisma.usersCreateNestedOneWithoutProjectsInput> = z.strictObject({
  create: z.union([ z.lazy(() => usersCreateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedCreateWithoutProjectsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => usersCreateOrConnectWithoutProjectsInputSchema).optional(),
  connect: z.lazy(() => usersWhereUniqueInputSchema).optional(),
});

export default usersCreateNestedOneWithoutProjectsInputSchema;
