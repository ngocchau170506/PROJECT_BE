import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { usersCreateWithoutProjectsInputSchema } from './usersCreateWithoutProjectsInputSchema';
import { usersUncheckedCreateWithoutProjectsInputSchema } from './usersUncheckedCreateWithoutProjectsInputSchema';
import { usersCreateOrConnectWithoutProjectsInputSchema } from './usersCreateOrConnectWithoutProjectsInputSchema';
import { usersUpsertWithoutProjectsInputSchema } from './usersUpsertWithoutProjectsInputSchema';
import { usersWhereInputSchema } from './usersWhereInputSchema';
import { usersWhereUniqueInputSchema } from './usersWhereUniqueInputSchema';
import { usersUpdateToOneWithWhereWithoutProjectsInputSchema } from './usersUpdateToOneWithWhereWithoutProjectsInputSchema';
import { usersUpdateWithoutProjectsInputSchema } from './usersUpdateWithoutProjectsInputSchema';
import { usersUncheckedUpdateWithoutProjectsInputSchema } from './usersUncheckedUpdateWithoutProjectsInputSchema';

export const usersUpdateOneWithoutProjectsNestedInputSchema: z.ZodType<Prisma.usersUpdateOneWithoutProjectsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => usersCreateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedCreateWithoutProjectsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => usersCreateOrConnectWithoutProjectsInputSchema).optional(),
  upsert: z.lazy(() => usersUpsertWithoutProjectsInputSchema).optional(),
  disconnect: z.union([ z.boolean(),z.lazy(() => usersWhereInputSchema) ]).optional(),
  delete: z.union([ z.boolean(),z.lazy(() => usersWhereInputSchema) ]).optional(),
  connect: z.lazy(() => usersWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => usersUpdateToOneWithWhereWithoutProjectsInputSchema), z.lazy(() => usersUpdateWithoutProjectsInputSchema), z.lazy(() => usersUncheckedUpdateWithoutProjectsInputSchema) ]).optional(),
});

export default usersUpdateOneWithoutProjectsNestedInputSchema;
