import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { projectsCreateManyOwnerInputSchema } from './projectsCreateManyOwnerInputSchema';

export const projectsCreateManyOwnerInputEnvelopeSchema: z.ZodType<Prisma.projectsCreateManyOwnerInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => projectsCreateManyOwnerInputSchema), z.lazy(() => projectsCreateManyOwnerInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default projectsCreateManyOwnerInputEnvelopeSchema;
